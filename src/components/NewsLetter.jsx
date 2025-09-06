import React from "react";

const NewsLetter = () => {
  return (
    <div className="flex flex-wrap justify-between  bg-black text-white max-w-[1520px] m-auto">
      <div className="my-4 py-2 px-2 m-2">
        <h1>Need advice on how to improve your flow </h1>
        <p>Sign Up to join our newsletter and stay up to date</p>
      </div>
      <div className="m-2 my-4 lg:w-auto sm:w-full">
        <div className=" flex justify-center w-full p-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="text-black rounded-md sm:w-full w-full h-[50px] px-2 "
          />
          <button className="bg-green-400 text-white rounded-md font-medium w-[200px] ml-3">
            Notify me
          </button>
        </div>
        <div className=" mt-4">
          <p className="px-2 mx-2 sm:w-full">
            we are concerned about the security of your data, Read {""}
            <span className="text-green-300">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
