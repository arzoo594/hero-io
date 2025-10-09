import React, { useState, useEffect } from "react";
import { NavLink, useLoaderData } from "react-router";
import LoadingSpinner from "./LoadingSpinner";

const Apps = () => {
  const data = useLoaderData();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchedApps, setSearchedApps] = useState(data);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      const term = search.trim().toLowerCase();
      const filtered = term
        ? data.filter((item) => item.title.toLowerCase().includes(term))
        : data;

      setSearchedApps(filtered);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [search, data]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="pt-10 text-center">
        <h1 className="text-3xl font-bold">Our All Applications</h1>
        <p className="mt-4 mx-2 text-gray-500">
          Explore All Apps on the Market Developed by us. We code for Millions.
        </p>
      </div>

      <div className="w-11/12 mx-auto pt-4 space-y-3 md:flex justify-between items-center">
        <h1 className="text-2xl font-semibold p-2 rounded-2xl text-gray-500">
          Apps Found: {searchedApps.length}
        </h1>

        <input
          type="text"
          placeholder="App Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-md px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="p-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          {searchedApps.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-10">
              <p className="text-lg font-medium text-gray-700 mb-4">
                No apps found
              </p>

              <button
                onClick={() => setSearch("")}
                className="w-[140px] inline-flex items-center justify-center p-2 rounded-md text-white font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:scale-105 transition-transform"
              >
                Show All Apps
              </button>
            </div>
          )}

          {searchedApps.map((item) => (
            <NavLink to={`/appsDetails/${item.id}`} key={item.id}>
              <div className="border rounded-lg shadow-md p-4 text-center bg-white hover:shadow-lg transition">
                <img
                  src={item.image}
                  alt={item.title}
                  className="bg-gray-200 p-2 w-32 h-32 mx-auto object-contain mb-4"
                />
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-gray-600">{item.companyName}</p>
                <p className="text-sm mt-2">{item.description}</p>
                <div className="mt-3 text-sm">
                  ⭐ {item.ratingAvg} | {item.reviews} Reviews | ⬇️{" "}
                  {item.downloads} Downloads
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
