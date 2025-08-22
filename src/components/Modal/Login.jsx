import { Carousel, Modal, ModalBody } from "flowbite-react";
import React from "react";
import guitar from "../../assets/guita.png";
import love from "../../assets/love.png";
import avatar from "../../assets/avatar.png";
import close from "../../assets/close.svg";
import google from "../../assets/google.png";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebase";

function Login({ toggleModal, status }) {
  const handleClick = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      toggleModal();
      console.log("user", result.user);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Modal
        theme={{
          content: {
            base: "relative w-full p-2 sm:p-4 md:h-auto",
            inner:
              "relative flex max-h-[95vh] flex-col rounded-lg bg-white shadow dark:bg-gray-700 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl",
          },
        }}
        onClick={toggleModal}
        show={status}
        className="bg-black rounded-none"
        position={"center"}
        size="md"
        popup={true}
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className="p-4 sm:p-6 bg-white"
        >
          <img
            onClick={toggleModal}
            src={close}
            alt="close"
            className="w-5 sm:w-6 absolute z-10 top-3 right-3 sm:top-4 sm:right-4 cursor-pointer"
          />
          <Carousel
            slide={false}
            theme={{
              indicators: {
                active: {
                  off: "bg-gray-300",
                  on: "bg-teal-300",
                },
                base: "h-2 w-2 rounded-full",
                wrapper:
                  "absolute bottom-2 left-1/2 flex -translate-x-1/2 space-x-2 sm:space-x-3",
              },
              scrollContainer: {
                base: "flex h-full snap-mandatory overflow-y-hidden overflow-x-scroll scroll-smooth",
                snap: "snap-x",
              },
              control: {
                base: "inline-flex items-center justify-center bg-transparent",
                icon: "w-6 sm:w-8 text-white dark:text-black",
              },
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-40 sm:h-56 md:h-64 pb-5 rounded-none"
          >
            <div className="flex flex-col items-center justify-center px-3">
              <img className="w-20 sm:w-24 pb-3 sm:pb-5" src={guitar} alt="" />
              <p
                style={{ color: "#002f34" }}
                className="text-center text-sm sm:text-base md:text-lg font-semibold max-w-xs sm:max-w-sm"
              >
                Help us become one of the safest places to buy and sell.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center px-3">
              <img className="w-20 sm:w-24 pb-3 sm:pb-5" src={love} alt="" />
              <p
                style={{ color: "#002f34" }}
                className="text-center text-sm sm:text-base md:text-lg font-semibold max-w-xs sm:max-w-sm"
              >
                Close deals from the comfort of your home.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center px-3">
              <img className="w-20 sm:w-24 pb-3 sm:pb-5" src={avatar} alt="" />
              <p
                style={{ color: "#002f34" }}
                className="text-center text-sm sm:text-base md:text-lg font-semibold max-w-xs sm:max-w-sm"
              >
                Keep all your favorites in one place.
              </p>
            </div>
          </Carousel>
        </div>

        <ModalBody
          className="bg-white p-4 sm:p-6 rounded-none"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-6">
            <div
              className="flex items-center justify-center rounded-md border-2 border-solid border-gray-300 px-5 py-2 sm:py-3 relative cursor-pointer active:bg-teal-100 w-full"
              onClick={handleClick}
            >
              <img
                className="w-5 sm:w-6 absolute left-3"
                src={google}
                alt="google"
              />
              <p className="text-xs sm:text-sm md:text-base text-gray-500">
                Continue with Google
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <p className="font-semibold text-xs sm:text-sm">OR</p>
              <p className="font-bold text-xs sm:text-sm md:text-base pt-2 underline underline-offset-4 cursor-pointer">
                Login with Email
              </p>
            </div>

            <div className="pt-4 sm:pt-8 flex flex-col items-center justify-center text-center">
              <p className="text-[10px] sm:text-xs">
                All your personal details are safe with us.
              </p>
              <p className="text-[10px] sm:text-xs pt-3 sm:pt-5">
                If you continue, you are accepting
              </p>
              <span className="text-blue-600 text-[10px] sm:text-xs">
                OLX Terms and Conditions and Privacy Policy
              </span>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}

export default Login;
