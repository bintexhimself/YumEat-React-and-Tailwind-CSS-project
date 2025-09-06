import React from "react";
import image5 from "../assets/img5.jpg";
export const Delivery = () => {
  return (
    <div className="w-full bg-white py-16 px-4">
      <h3 className="text-orange-700 font-bold text-2xl text-center">
        Quick Delivery App
      </h3>
      <div className="w-[1240] mx-auto grid md:grid-cols-2 py-6">
        <img className="w-[550px] mx-auto my-4" src={image5} />
        <div className="flex flex-col justify-center px-2 py-2">
          <p className="text-[#00df9a] font-bold ">Get The App</p>
          <h1 className="font-bold md:text-4xl sm:text-3xl text-2xl py-2">
            Limitless Convenience on-demand
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
            illum, dolores sed nulla laboriosam quossandae odio non
            exercitationem doloremque nam corporis eaque numquam iusto dolore
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
            illum, dolores sed nulla laboriosam quossandae odio non
            exercitationem doloremque nam corporis eaque numquam iusto dolore
            ratione laborum repellendus ad. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Suscipit illum, dolores sed nulla
            laboriosam quossandae odio non exercitationem doloremque nam
            corporis eaque numquam iusto dolore ratione laborum repellendus ad.
          </p>
          <button className="w-[200px] text-[#00df9a] bg-black mx-auto rounded-md font-medium my-6 py-3 md:mx-0">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};
