import React from "react";
import {
  FaDribbbleSquare,
  FaFacebookSquare,
  FaGithubSquare,
  FaInstagram,
  FaTwitterSquare,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="px-4 py-2 bg-black max-w-[1520px] m-auto">
      <hr className="w-[400px] py-4"></hr>
      <div className="py-2 px-2 grid lg:grid-cols-3 gap-8 text-gray-300">
        <div>
          <h1 className="w-full font-bold text-orange-700 text-3xl">YumEats</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatum
            eos iste temporibus voluptas veniam molestias cupiditate veritatis,
            eum fugit ea quo possimus rem, velit necessitatibus quod maxime,
            officia quis vitae!
          </p>
          <div className="flex justify-between my-6">
            <FaFacebookSquare size={30} className="text-white" />
            <FaInstagram size={30} className="text-white" />
            <FaTwitterSquare size={30} className="text-white" />
            <FaGithubSquare size={30} className="text-white" />
            <FaDribbbleSquare size={30} className="text-white" />
          </div>
        </div>
        <div className="flex justify-between mt-6 lg:col-span-2">
          <div>
            <h6 className="te">Location</h6>
            <ul>
              <li className="py-2 text-sm">NewYork</li>
              <li className="py-2 text-sm">USA</li>
              <li className="py-2 text-sm">India</li>
              <li className="py-2 text-sm">Canada</li>
            </ul>
          </div>
          <div>
            <h6 className="te">Location</h6>
            <ul>
              <li className="py-2 text-sm">NewYork</li>
              <li className="py-2 text-sm">USA</li>
              <li className="py-2 text-sm">India</li>
              <li className="py-2 text-sm">Canada</li>
            </ul>
          </div>
          <div>
            <h6 className="te">Location</h6>
            <ul>
              <li className="py-2 text-sm">NewYork</li>
              <li className="py-2 text-sm">USA</li>
              <li className="py-2 text-sm">India</li>
              <li className="py-2 text-sm">Canada</li>
            </ul>
          </div>
          <div>
            <h6 className="te">Location</h6>
            <ul>
              <li className="py-2 text-sm">NewYork</li>
              <li className="py-2 text-sm">USA</li>
              <li className="py-2 text-sm">India</li>
              <li className="py-2 text-sm">Canada</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
