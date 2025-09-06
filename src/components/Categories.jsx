import React from "react";
import { categories } from "../data/data";

const Categories = () => {
  return (
    <div className="max-w-[1520px] m-auto px-4 py-4">
      <h1 className="text-2xl font-bold text-orange-700 text-center">
        Trending Categories
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-5 py-5 px-2">
        {categories.map((item) => {
          return (
            <div
              key={item.id}
              className="p-4 flex justify-center items-center hover:scale-105 duration-300"
            >
              <img
                className="shadow-xl rounded-xl w-40 h-15 object-cover"
                src={item.img}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
