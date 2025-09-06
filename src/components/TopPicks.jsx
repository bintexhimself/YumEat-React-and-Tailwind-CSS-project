import React from "react";
import { topPicks } from "../data/data";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";

export const TopPicks = () => {
  return (
    <>
      <h1 className="text-2xl font-bold text-orange-700 text-center">
        Top Picks
      </h1>
      <div className="hidden lg:flex m-auto py-2 px-2 max-w[1520px]">
        <Splide
          options={{ perPage: 4, gap: "0.5rem", drag: "free", arrows: false }}
        >
          {topPicks.map((item) => {
            return (
              <SplideSlide key={item.id}>
                <div className="rounded-3xl relative">
                  <div className=" absolute w-full h-full rounded-3xl bg-black/50 text-white ">
                    <p className="px-3 mx-3 font-bold text-2xl">{item.title}</p>
                    <p className="px-3 mx-3 ">{item.price}</p>
                    <button className="border-dotted rounded-3xl border-2 text-white mx-3 px-2 absolute bottom-4">
                      Add To Cart
                    </button>
                  </div>
                  <img
                    className="h-[200px] w-full object-cover rounded-3xl cursor-pointer hover:scale-105 ease-out duration-300"
                    src={item.img}
                  />
                </div>
              </SplideSlide>
            );
          })}
        </Splide>
      </div>
    </>
  );
};
