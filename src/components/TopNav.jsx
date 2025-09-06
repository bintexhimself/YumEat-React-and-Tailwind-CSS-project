import React, { useState } from "react";
import { AiOutlineMenu, AiOutlineSearch, AiOutlineClose } from "react-icons/ai";
import { BsFillCartFill, BsPerson } from "react-icons/bs";
import { FaGoogleWallet } from "react-icons/fa";
import { MdHelp, MdOutlineFavorite } from "react-icons/md";
import { TbTruckReturn } from "react-icons/tb";

export const TopNav = () => {
  const [sideBar, setSideBar] = useState(false);
  console.log(sideBar);
  return (
    <div className="max-w-[1520] mx-auto flex justify-between items-center p-4">
      <div className="flex items-center">
        <div onClick={() => setSideBar(!sideBar)} className="cursor-pointer">
          <AiOutlineMenu sice={25} />
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl px-2">
          Yum<span className="font-bold">Eat</span>
        </h1>
        <div className="hidden lg:flex items-center bg-gray-200 rounded-full p-1 text-[14px]">
          <p className="bg-orange-700 text-white rounded-full p-2 text-bold">
            Free
          </p>
          <p className="p-2 text-bold">Delivery</p>
        </div>
      </div>
      <div className="bg-gray-200 rounded-full flex items-center px-2 w-[200px] sm:w-[400px] lg:w-[500px] ">
        <AiOutlineSearch size={25} />
        <input
          className="bg-transparent p-2 w-full focus:outline-none"
          type="text"
          placeholder="search meal"
        />
      </div>
      <button className="bg-orange-700 text-white hidden md:flex items-center py-2 px-4 rounded-full">
        <BsFillCartFill size={20} />
        Cart
      </button>
      {sideBar ? (
        <div
          className="bg-black/70 fixed w-full h-screen z-10 top-0 left-0"
          onClick={() => setSideBar(!sideBar)}
        ></div>
      ) : (
        ""
      )}
      <div
        className={
          sideBar
            ? "fixed top-0 left-0 w-[300px] h-screen bg-white z-10 duration-300"
            : "fixed top-0 left-[-100%] w-[300px] h-screen bg-white z-10 duration-300"
        }
      >
        <AiOutlineClose
          onClick={() => setSideBar(!sideBar)}
          size={25}
          className="absolute top-4 right-4 cursor-pointer"
        />
        <h2 className="text-2xl p-4">
          Yum<span className="text-orange-700 font-bold">Eat</span>
        </h2>
        <ul className="flex flex-col p-4 text-gray-800">
          <li className="text-xl py-4 flex">
            <BsPerson
              size={25}
              className="mr-4 text-white bg-black rounded-full"
            />
            My Account
          </li>
          <li className="text-xl py-4 flex">
            <TbTruckReturn
              size={25}
              className="mr-4 text-white bg-black rounded-full"
            />
            Delivery
          </li>
          <li className="text-xl py-4 flex">
            <MdOutlineFavorite
              size={25}
              className="mr-4 text-white bg-black rounded-full"
            />
            My Favourite
          </li>
          <li className="text-xl py-4 flex">
            <FaGoogleWallet
              size={25}
              className="mr-4 text-white bg-black rounded-full"
            />
            My Wallet
          </li>
          <li className="text-xl py-4 flex">
            <MdHelp
              size={25}
              className="mr-4 text-white bg-black rounded-full"
            />
            Help
          </li>
        </ul>
      </div>
    </div>
  );
};
