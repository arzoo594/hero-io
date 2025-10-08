import React from "react";
import { FaArrowCircleDown } from "react-icons/fa";
import { FcRating } from "react-icons/fc";

const SliceData = ({ item }) => {
  const { image, downloads, ratingAvg, companyName, description } = item;

  return (
    <div className="border p-4 rounded-lg  flex flex-col items-center bg-white">
      <img
        src={image}
        alt={companyName}
        className="w-full bg-gray-200 p-2 h-32 object-contain mb-4"
      />

      <p className="font-bold mb-4 w-9/12 mx-auto ">{description}</p>
      <div className="flex justify-around w-full">
        <div className="flex items-center gap-2 bg-purple-100 p-2 rounded-2xl">
          <FaArrowCircleDown className="text-blue-600 text-xl" />
          <span className="text-blue-600 font-medium">{downloads}</span>
        </div>
        <div className="flex items-center gap-2 bg-orange-100 p-2 rounded-2xl">
          <FcRating className="text-yellow-500 text-xl" />
          <span className="text-yellow-500 font-medium">{ratingAvg}</span>
        </div>
      </div>
    </div>
  );
};

export default SliceData;
