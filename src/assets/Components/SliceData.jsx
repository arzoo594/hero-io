import React from "react";
import { FaArrowCircleDown } from "react-icons/fa";
import { FcRating } from "react-icons/fc";

const SliceData = ({ item }) => {
  const { image, downloads, ratingAvg, companyName } = item;

  return (
    <div className="border p-4 rounded-lg shadow-md flex flex-col items-center hover:shadow-lg transition duration-300">
      <img
        src={image}
        alt={companyName}
        className="w-32 h-32 object-contain mb-4"
      />
      <p className="font-semibold mb-4 text-center">{companyName}</p>
      <div className="flex justify-around w-full">
        <div className="flex items-center gap-2">
          <FaArrowCircleDown className="text-blue-600 text-xl" />
          <span className="text-blue-600 font-medium">
            {downloads.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <FcRating className="text-yellow-500 text-xl" />
          <span className="text-yellow-500 font-medium">{ratingAvg}</span>
        </div>
      </div>
    </div>
  );
};

export default SliceData;
