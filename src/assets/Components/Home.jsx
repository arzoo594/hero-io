import React from "react";
import img from "../Images/hero.png";
import { Link, useLoaderData } from "react-router";
import { FaGooglePlay, FaAppStore } from "react-icons/fa";
import SliceData from "./SliceData";
import { IoCloudDownloadSharp } from "react-icons/io5";
import { FcRating } from "react-icons/fc";

const Home = () => {
  const allData = useLoaderData();
  const sixData = allData.slice(0, 8);
  console.log(sixData);

  return (
    <div>
      <div className="mt-10 mb-10 w-11/12 mx-auto text-center">
        <h1 className="text-2xl font-semibold">
          We Build <span className="text-[#9F62F2]">Productive</span> Apps
        </h1>
        <p className="text-gray-400 mt-4 mb-4">
          We build innovative and productive apps that simplify daily tasks...
        </p>

        <div className="flex justify-center items-center gap-4 my-6">
          <Link
            to="https://play.google.com/store/games?hl=en"
            className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-2xl font-semibold"
          >
            <FaGooglePlay className="text-green-600 text-xl" />
            <span>Google Play</span>
          </Link>

          <Link
            to="https://www.apple.com/app-store/"
            className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-2xl font-semibold"
          >
            <FaAppStore className="text-blue-600 text-xl" />
            <span>App Store</span>
          </Link>
        </div>

        <img src={img} alt="hero" className="mx-auto mt-10 w-8/12 md:w-8/12" />
      </div>

      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-full min-h-58 -mt-10 text-white">
        <h1 className="text-2xl font-semibold text-center mt-5 py-6">
          Trusted by Millions, Built for You
        </h1>
        <div className="md:flex w-7/12 mx-auto justify-between text-center mt-3">
          <div className="items-center justify-center text-center ">
            <p>Total Downloads</p>
            <div className="flex items-center justify-center  gap-4 text-center">
              <p className="text-5xl font-extrabold my-2">29.6M</p>
              <p className="text-3xl">
                <IoCloudDownloadSharp />
              </p>
            </div>
            <p>21% More Than Last Month</p>
          </div>
          <div>
            <p>Total Reviews</p>
            <div className="flex items-center justify-center  gap-4 text-center">
              <p className="text-5xl font-extrabold my-2">906K</p>
              <p className="text-3xl">
                <FcRating />
              </p>
            </div>
            <p>46% More Than Last Month</p>
          </div>
          <div>
            <p>Active Apps</p>
            <div className="flex items-center justify-center  gap-4 text-center">
              <p className="text-5xl font-extrabold my-2">132+</p>
              <p className="text-3xl">
                <FaGooglePlay />
              </p>
            </div>
            <p>31 More Will Launch</p>
          </div>
        </div>
      </div>

      <div className="my-10 w-11/12 mx-auto">
        <p className="text-4xl font-semibold text-center my-2">Trending Data</p>
        <p className="text-center">
          Explore All Trending Apps on the Market Developed by us
        </p>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6 mt-10">
          {sixData.map((item) => (
            <SliceData key={item.id} item={item} />
          ))}
        </div>
      </div>
      <div className="flex justify-center">
        <Link
          to="/apps"
          className="items-center text-center justify-center flex p-2 rounded-md text-white font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-[150px] mb-10"
        >
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
