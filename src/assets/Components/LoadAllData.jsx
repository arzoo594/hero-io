import React from "react";
import { useLoaderData } from "react-router";
const LoadAllData = () => {
  const data = useLoaderData();
  return (
    <div className="bg-gray-200">
      <div className="w-11/12 mx-auto pt-4">
        <h1 className="text-2xl font-semibold">Apps Found: {data.length}</h1>
      </div>
      <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-md p-4 text-center bg-white"
          >
            <img
              src={item.image}
              alt={item.title}
              className="bg-gray-200 p-2 w-32 h-32 mx-auto object-contain mb-4"
            />
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-gray-600">{item.companyName}</p>
            <p className="text-sm mt-2">{item.description}</p>
            <div className="mt-3 text-sm">
              ⭐ {item.ratingAvg} | {item.reviews} Reviews | ⬇️ {item.downloads}{" "}
              Downloads
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadAllData;
