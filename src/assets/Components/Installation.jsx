import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const getInstalledApps = () => {
  const stored = localStorage.getItem("installedApps");
  return stored ? JSON.parse(stored) : [];
};

const removeInstalledApp = (id) => {
  const existing = getInstalledApps();
  const updated = existing.filter((app) => app.id !== id);
  localStorage.setItem("installedApps", JSON.stringify(updated));
};

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    setInstalledApps(getInstalledApps());
  }, []);

  const handleUninstall = (id, title) => {
    removeInstalledApp(id);
    setInstalledApps(getInstalledApps());

    toast.info(`${title} uninstalled successfully!`);
  };

  const handleSortChange = (e) => {
    const order = e.target.value;
    setSortOrder(order);

    const appsCopy = [...installedApps];

    if (order === "High-Low") {
      appsCopy.sort((a, b) => b.downloads - a.downloads);
    } else if (order === "Low-High") {
      appsCopy.sort((a, b) => a.downloads - b.downloads);
    }

    setInstalledApps(appsCopy);
  };

  return (
    <div className="w-11/12 mx-auto py-10">
      <h2 className="text-3xl font-bold mb-2 text-center">
        Your Installation Page
      </h2>
      <p className="text-center mb-4 text-gray-500">
        Explore All Trending Apps on the Market developed by us
      </p>

      {installedApps.length > 0 && (
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-700 text-lg">
            Total Installed Apps: {installedApps.length}
          </p>

          <select
            value={sortOrder}
            onChange={handleSortChange}
            className="border p-2 rounded-lg text-lg"
          >
            <option value="">Sort by Downloads</option>
            <option value="High-Low">High-Low</option>
            <option value="Low-High">Low-High</option>
          </select>
        </div>
      )}

      {installedApps.length === 0 && (
        <p className="text-center">No apps installed yet.</p>
      )}

      {installedApps.map((app) => (
        <div
          key={app.id}
          className="w-11/12 mx-auto py-6 flex flex-col md:flex-row items-start gap-10 border rounded-xl mb-6"
        >
          <img
            src={app.image}
            alt={app.title}
            className="w-48 h-48 object-contain mb-4 md:mb-0"
          />

          <div>
            <h1 className="text-3xl font-bold mb-4">{app.title}</h1>
            <p className="text-2xl border-b-1 pb-3">
              Developed By <span className="text-purple-400">Arzoo</span>
            </p>

            <div className="flex gap-6 mt-4 mb-6">
              <div>
                <p className="text-2xl">⬇️</p>
                <p>Downloads</p>
                <p className="font-extrabold text-2xl">{app.downloads}</p>
              </div>
              <div>
                <p className="text-2xl">⭐</p>
                <p>Average Rating</p>
                <p className="font-extrabold text-2xl">{app.ratingAvg}</p>
              </div>
              <div>
                <p className="text-2xl">😍</p>
                <p>Reviews</p>
                <p className="font-extrabold text-2xl">{app.reviews}</p>
              </div>
            </div>

            <p className="text-2xl mb-4">{app.description}</p>

            <button
              onClick={() => handleUninstall(app.id, app.title)}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Uninstall
            </button>
          </div>
        </div>
      ))}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default Installation;
