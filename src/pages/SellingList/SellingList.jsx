import React, { useState } from "react";
import { itemsContext } from "../../context/item";
import Navbar from "../../components/Navbar/Navbar";
import Login from "../../components/Modal/Login";
import Sell from "../../components/Modal/Sell";
import { userAuth } from "../../context/Auth";
import { useMyList } from "../../context/MyList";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

function SellingList() {
    const [openModal, setModal] = useState(false);
    const [openModalSell, setModalSell] = useState(false);
    const [editItem, setEditItem] = useState(null);

    const itemCtx = itemsContext();
    const { user } = userAuth();
    const { myList, removeFromList, loading, actionLoading } = useMyList();

    const toggleModal = () => setModal(!openModal);
    const toggleModalSell = () => setModalSell(!openModalSell);

    const handleRemove = async (listId) => {
        try {
            await removeFromList(listId);
        } catch (error) {
            console.log("Error removing product from list", error);
        }
    };

    const handleEdit = (item) => {
        setEditItem(item);
        setModalSell(true);
    };

    const handleAdd = () => {
        setEditItem(null);
        setModalSell(true);
    };

    if (loading) return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid mb-4"></div>
                <p className="text-gray-700 text-lg font-medium">Loading, please wait...</p>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar toggleModal={toggleModal} toggleModalSell={handleAdd} />

            <Login toggleModal={toggleModal} status={openModal} />
            <Sell
                setItems={itemCtx.setItems}
                toggleModalSell={toggleModalSell}
                status={openModalSell}
                editingItem={editItem}
            />

            <main className="flex-grow p-4 sm:p-6 md:p-8 lg:p-12">
                <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center sm:text-left">
                    My Ads
                </h2>

                {myList.length === 0 ? (
                    loading ? (
                        <div className="flex items-center justify-center h-screen bg-gray-100">
                            <div className="flex flex-col items-center">
                                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid mb-4"></div>
                                <p className="text-gray-700 text-lg font-medium">Loading, please wait...</p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-500 text-center sm:text-left">
                            You haven’t posted any ads yet.
                        </p>)
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                        {myList.map((item) => (
                            <div
                                key={item.id}
                                className="rounded-lg overflow-hidden shadow-lg border p-4 relative bg-white hover:shadow-xl transition duration-200"
                            >
                                <img
                                    className="w-full h-40 sm:h-48 md:h-52 lg:h-56 object-cover bg-gray-200 rounded"
                                    src={item.imageUrl || "https://via.placeholder.com/300x200"}
                                    alt={item.trimmedTitle || "Product"}
                                />

                                <div className="mt-4 space-y-1">
                                    <h3 className="text-base sm:text-lg font-medium truncate">
                                        {item.trimmedTitle}
                                    </h3>
                                    <p className="text-lg sm:text-xl font-bold text-gray-800">
                                        ₹ {item.trimmedPrice}
                                    </p>
                                    <p className="text-gray-400 text-xs sm:text-sm">
                                        Posted:{" "}
                                        {item.createAt
                                            ? new Date(item.createAt).toLocaleDateString()
                                            : "N/A"}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 justify-between mt-4">
                                    <Link to={"/ProductDetails"} state={{ item }} key={item.id}>
                                        <button className="w-full sm:w-auto bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300 text-sm sm:text-base">
                                            View
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="w-full sm:w-auto bg-blue-200 text-blue-700 px-3 py-1 rounded hover:bg-blue-300 text-sm sm:text-base"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleRemove(item.id)}
                                        className="w-full sm:w-auto bg-red-200 text-red-700 px-3 py-1 rounded hover:bg-red-300 text-sm sm:text-base flex items-center justify-center"
                                        disabled={actionLoading}
                                    >
                                        {actionLoading ? (
                                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-red-500 border-solid"></div>
                                        ) : (
                                            "Delete"
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div >
    );
}

export default SellingList;
