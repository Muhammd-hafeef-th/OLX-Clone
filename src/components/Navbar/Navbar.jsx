import React from "react";
import "./Navbar.css";
import logo from "../../assets/olx_logo_2025.svg";
import search from "../../assets/search1.svg";
import arrow from "../../assets/arrow-down.svg";
import searchwt from "../../assets/search.svg";
import addbtn from "../../assets/addButton.png";
import { Logout } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { userAuth } from "../../context/Auth";
import { useMyList } from "../../context/MyList";

const Navbar = (props) => {
  const { user } = userAuth();
  const { myList } = useMyList();
  const navigate = useNavigate();
  const { toggleModal, toggleModalSell } = props;

  return (
    <div>
      <nav className="fixed top-0 left-0 z-50 w-full p-2 pl-3 pr-3 shadow-lg bg-gradient-to-b from-slate-100 to-gray-50 border-b-4 border-white flex flex-wrap items-center justify-between gap-2 transition-all duration-300">
        <img
          onClick={() => navigate("/")}
          src={logo}
          alt=""
          className="w-10 sm:w-12 hover:scale-105 transition-transform cursor-pointer"
        />

        <div className="relative location-search ml-2 hidden md:flex">
          <img src={search} alt="" className="absolute top-3.5 left-2 w-5" />
          <input
            className="w-[120px] lg:w-[200px] xl:w-[270px] p-2.5 pl-8 pr-8 border-2 border-black rounded-md placeholder:text-ellipsis focus:outline-none focus:border-teal-500 hover:border-teal-400 transition-colors text-sm"
            placeholder="Search city, area..."
            type="text"
          />
          <img
            src={arrow}
            alt=""
            className="absolute top-3.5 right-3 w-5 cursor-pointer hover:scale-110 transition-transform"
          />
        </div>

        <div className="ml-2 mr-2 relative flex-grow min-w-[140px] sm:min-w-[200px] md:min-w-[300px]">
          <input
            placeholder="Find Cars, Mobile Phones, and More..."
            type="text"
            className="w-full p-2.5 md:p-3 border-2 border-black rounded-md placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:border-teal-500 hover:border-teal-400 transition-colors"
          />
          <div
            className="flex justify-center items-center absolute top-0 right-0 h-full rounded-r-md w-10 md:w-12 hover:bg-teal-900 transition-colors"
            style={{ backgroundColor: "#002f34" }}
          >
            <img
              className="w-4 md:w-5 filter invert hover:scale-110 transition-transform"
              src={searchwt}
              alt="search icon"
            />
          </div>
        </div>

        <div className="mx-1 md:ml-5 md:mr-5 relative lang hidden sm:flex items-center">
          <p className="font-bold mr-1 text-gray-700 hover:text-gray-900 transition-colors text-sm md:text-base">
            English
          </p>
          <img
            src={arrow}
            alt=""
            className="w-4 md:w-5 mr-2 cursor-pointer hover:scale-110 transition-transform"
          />
        </div>

        <div
          onClick={() => navigate("/myList")}
          className="flex items-center ml-1 hover:underline cursor-pointer font-semibold text-gray-700 hover:text-[#002f34] transition text-sm sm:text-base"
        >
          My List
          <span className="ml-2 bg-[#002f34] text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {myList.length}
          </span>
        </div>

        {!user ? (
          <p
            onClick={toggleModal}
            className="font-bold underline ml-2 sm:ml-5 cursor-pointer text-[#002f34] hover:text-teal-600 transition-colors text-sm sm:text-base"
          >
            Login
          </p>
        ) : (
          <div className="relative navbar-profile ml-2 sm:ml-5">
            <p className="font-bold cursor-pointer text-[#002f34] hover:text-teal-600 transition-colors text-sm sm:text-base">
              {user.displayName?.split(" ")[0]}
            </p>
            <div className="dropdown z-50 text-sm sm:text-base">
              {user ? (
                <p onClick={() => Logout()}>Sign Out</p>
              ) : (
                <p onClick={toggleModal}>Sign In</p>
              )}
            </div>
          </div>
        )}

        <img
          onClick={user ? toggleModalSell : toggleModal}
          className="w-20 sm:w-24 mx-1 sm:ml-5 sm:mr-5 shadow-lg rounded-full cursor-pointer hover:scale-105 transition-transform"
          src={addbtn}
          alt=""
        />
      </nav>

      <div className="w-full relative z-0 flex overflow-x-auto shadow-md p-2 pt-20 pl-4 md:pl-10 pr-4 md:pr-10 bg-gray-50 scrollbar-hide">
        <ul className="list-none flex items-center font-semibold gap-4 md:gap-6 text-xs sm:text-sm text-gray-800 whitespace-nowrap">
          <li className="flex items-center text-xs sm:text-sm font-bold uppercase cursor-pointer hover:text-[#002f34] transition-colors">
            All Categories
            <img
              className="w-3 sm:w-4 ml-1 sm:ml-2 hover:scale-110 transition-transform"
              src={arrow}
              alt="arrow"
            />
          </li>
          <li className="hover:text-[#002f34] transition-colors cursor-pointer">Cars</li>
          <li className="hover:text-[#002f34] transition-colors cursor-pointer">Motorcycles</li>
          <li className="hover:text-[#002f34] transition-colors cursor-pointer">Mobile Phones</li>
          <li className="hover:text-[#002f34] transition-colors cursor-pointer">For Sale: Houses & Apartments</li>
          <li className="hover:text-[#002f34] transition-colors cursor-pointer">Scooters</li>
          <li className="hover:text-[#002f34] transition-colors cursor-pointer">Commercial & Other Vehicles</li>
          <li className="hover:text-[#002f34] transition-colors cursor-pointer">For Rent: Houses & Apartments</li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
