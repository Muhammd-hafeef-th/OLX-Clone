import { Modal, ModalBody } from "flowbite-react";
import React, { useEffect, useState } from "react";
import Input from "../Input/Input";
import { userAuth } from "../../context/Auth";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { fetchFromFireStore, fireStore } from "../../firebase";
import fileupload from "../../assets/fileUpload.svg";
import loading from "../../assets/loading.gif";
import close from "../../assets/close.svg";

function Sell(props) {
  const { setItems, toggleModalSell, status, editingItem = null } = props;
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [submiting, setSubmiting] = useState(false);
  const [image, setImage] = useState(null);

  const auth = userAuth();

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.trimmedTitle || "");
      setCategory(editingItem.trimmedCategory || "");
      setPrice(editingItem.trimmedPrice || "");
      setDescription(editingItem.trimmedDescription || "");
      setImage(null);
    } else {
      setTitle("");
      setCategory("");
      setPrice("");
      setDescription("");
      setImage(null);
    }
  }, [editingItem, status]);

  const handleImageUpload = (event) => {
    if (event.target.files) {
      setImage(event.target.files[0]);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!auth?.user) {
      alert("Please login to continue");
      return;
    }
    setSubmiting(true);

    const readImgeAsDataUrl = (file) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const imageUrl = reader.result;
          localStorage.setItem(`image_${file.name}`, imageUrl);
          resolve(imageUrl);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    };

    let imageUrl = editingItem?.imageUrl || "";
    if (image) {
      try {
        imageUrl = await readImgeAsDataUrl(image);
      } catch (error) {
        console.log(error);
        alert("Failed to read image");
        return;
      }
    }

    const trimmedTitle = title.trim();
    const trimmedCategory = category.trim();
    const trimmedPrice = price.toString().trim();
    const trimmedDescription = description.trim();

    if (
      !trimmedTitle ||
      !trimmedCategory ||
      !trimmedPrice ||
      !trimmedDescription
    ) {
      alert("All fields required");
      setSubmiting(false);
      return;
    }

    try {
      if (editingItem) {
        const productRef = doc(fireStore, "Products", editingItem.id);
        await updateDoc(productRef, {
          trimmedTitle,
          trimmedCategory,
          trimmedPrice,
          trimmedDescription,
          imageUrl,
        });
      } else {
        await addDoc(collection(fireStore, "Products"), {
          trimmedTitle,
          trimmedCategory,
          trimmedPrice,
          imageUrl,
          trimmedDescription,
          userId: auth.user.uid,
          userName: auth.user.displayName || "Anonymous",
          createAt: new Date().toDateString(),
        });
      }

      const datas = await fetchFromFireStore();
      setItems(datas);
      toggleModalSell();
      setImage(null);
    } catch (error) {
      console.log(error);
      alert("Failed to save item");
    } finally {
      setSubmiting(false);
    }
  };

  return (
    <div>
      <Modal
        theme={{
          content: {
            base: "relative w-full p-2 sm:p-4 md:h-auto",
            inner:
              "relative flex max-h-[95vh] flex-col rounded-lg bg-white shadow dark:bg-gray-700 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl",
          },
        }}
        onClick={toggleModalSell}
        show={status}
        className="bg-black"
        position={"center"}
        size="md"
        popup={true}
      >
        <ModalBody
          className="bg-white max-h-[90vh] overflow-y-auto p-4 sm:p-6 rounded-md"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            onClick={() => {
              toggleModalSell();
              setImage(null);
            }}
            className="w-5 sm:w-6 absolute z-10 top-4 sm:top-6 right-5 sm:right-8 cursor-pointer"
            src={close}
            alt="close"
          />
          <div className="p-2 sm:p-4 md:p-6">
            <p className="font-bold text-base sm:text-lg md:text-xl mb-3">
              {editingItem ? "Edit Item" : "Sell Item"}
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <Input setInput={setTitle} placeholder="Title" value={title} />
              <Input
                setInput={setCategory}
                placeholder="Category"
                value={category}
              />
              <Input setInput={setPrice} placeholder="Price" value={price} />
              <Input
                setInput={setDescription}
                placeholder="Description"
                value={description}
              />

              <div className="pt-2 w-full relative">
                <div className="relative h-36 sm:h-48 md:h-60 w-full border-2 border-black border-solid rounded-md flex justify-center items-center overflow-hidden">
                  {image ? (
                    <img
                      className="object-contain max-h-full"
                      src={URL.createObjectURL(image)}
                      alt="Preview"
                    />
                  ) : editingItem?.imageUrl ? (
                    <img
                      className="object-contain max-h-full"
                      src={editingItem.imageUrl}
                      alt="Preview"
                    />
                  ) : (
                    <div className="flex flex-col items-center px-2 text-center">
                      <img className="w-10 sm:w-12" src={fileupload} alt="" />
                      <p className="text-[11px] sm:text-sm pt-2">
                        Click to upload images
                      </p>
                      <p className="text-[11px] sm:text-sm pt-1">
                        SVG, PNG, JPG
                      </p>
                    </div>
                  )}

                  <input
                    key={image ? image.name : editingItem?.imageUrl || "empty"}
                    onChange={handleImageUpload}
                    className="absolute inset-0 h-full w-full opacity-0 cursor-pointer z-30"
                    type="file"
                    accept="image/*"
                    required={!editingItem && !image}
                  />
                </div>
              </div>

              {submiting ? (
                <div className="w-full flex h-14 justify-center pt-4 pb-2">
                  <img
                    className="w-24 sm:w-32 object-cover"
                    src={loading}
                    alt=""
                  />
                </div>
              ) : (
                <div className="w-full pt-2">
                  <button
                    className="w-full py-2 sm:py-3 rounded-lg text-white text-sm sm:text-base"
                    style={{ backgroundColor: "#002f34" }}
                  >
                    {editingItem ? "Update Item" : "Sell Item"}
                  </button>
                </div>
              )}
            </form>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}

export default Sell;
