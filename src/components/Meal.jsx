import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { mealData } from "../data/data";

export const Meal = () => {
  const [food, setFoods] = useState(mealData);

  const filterFood = (category) => {
    setFoods(
      mealData.filter((item) => {
        return item.category === category;
      })
    );
  };
  return (
    <div className="max-w-[1520px] m-auto px-4 py-2">
      <h1 className="text-2xl font-bold text-orange-700 text-center">
        Our Meal
      </h1>
      <div className="flex flex-col lg:flex-row justify-center">
        <div className="flex justify-center ">
          <button
            onClick={() => {
              setFoods(mealData);
            }}
            className="m-1 border rounded-2xl py-1 px-5 w-auto bg-orange-700 text-white hover:bg-white hover:text-orange-700 hover:border-orange-700 "
          >
            All
          </button>
          <button
            onClick={() => filterFood("pizza")}
            className="m-1 border rounded-2xl py-1 px-5 w-auto bg-orange-700 text-white hover:bg-white hover:text-orange-700  hover:border-orange-700"
          >
            Pizza
          </button>
          <button
            onClick={() => filterFood("chicken")}
            className="m-1 border rounded-2xl py-1 px-5 w-auto bg-orange-700 text-white hover:bg-white hover:text-orange-700  hover:border-orange-700"
          >
            Chicken
          </button>
          <button
            onClick={() => filterFood("salad")}
            className="m-1 border rounded-2xl py-1 px-5 w-auto bg-orange-700 text-white hover:bg-white hover:text-orange-700  hover:border-orange-700"
          >
            Salad
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-4 gap-6 py-2">
        {food.map((item) => {
          return (
            <div
              className="border-none hover:scale-105 duration-300"
              key={item.id}
            >
              <img
                src={item.img}
                className="w-full h-[200px] 0bject-cover rounded-lg"
              />
              <div className="flex justify-between py-2 px-4">
                <p className="font-bold">{item.name}</p>
                <p className="bg-orange-700 h-18 w-18 rounded-full -mt-10 text-white py-3 px-2 border-8 font-bold">
                  {item.price}
                </p>
              </div>
              <div className="py-2 px-4">
                <p className="flex items-center text-indigo-600 ">
                  View More <FaArrowRight className="w-5 h-2.5  " />
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
