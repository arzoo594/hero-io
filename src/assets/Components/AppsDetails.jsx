import React, { useState, useEffect } from "react";
import { useLoaderData, useParams, useNavigate, Link } from "react-router";
import { RiSignalWifiErrorFill } from "react-icons/ri";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const getInstalledApps = () => {
  const stored = localStorage.getItem("installedApps");
  return stored ? JSON.parse(stored) : [];
};

const addInstalledApp = (app) => {
  const existing = getInstalledApps();
  const isExist = existing.some((item) => item.id === app.id);
  if (!isExist) {
    existing.push(app);
    localStorage.setItem("installedApps", JSON.stringify(existing));
  }
};

const AppsDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();
  const singleApp = data.find((app) => app.id === parseInt(id));

  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (singleApp) {
      const installed = getInstalledApps().some(
        (app) => app.id === singleApp.id
      );
      setIsInstalled(installed);
    }
  }, [singleApp]);

  if (!singleApp) {
    return (
      <div className="w-11/12 mx-auto py-20 text-center flex flex-col items-center gap-6">
        <RiSignalWifiErrorFill className="text-6xl text-red-500" />
        <h1 className="text-4xl font-bold">App Not Found</h1>
        <p className="text-xl text-gray-500">
          The app you are looking for does not exist or has been removed.
        </p>
        <Link
          to="/"
          className="mt-4 px-6 py-3 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-full font-semibold hover:opacity-90 transition"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const handleInstall = () => {
    addInstalledApp(singleApp);
    setIsInstalled(true);

    toast.success(`${singleApp.title} installed successfully!`);

    setTimeout(() => {
      navigate("/installation");
    }, 1500);
  };

  return (
    <div>
      <div className="w-11/12 mx-auto py-10 flex flex-col md:flex-row items-start gap-20">
        <img
          src={singleApp.image}
          alt={singleApp.title}
          className="w-48 h-48 object-contain mb-6"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">{singleApp.description}</h1>
          <p className="text-2xl border-b-1 pb-3">
            Developed By <span className="text-purple-400">Arzoo</span>
          </p>

          <div className="flex gap-6 mt-4 mb-6">
            <div>
              <p className="text-2xl">⬇️</p>
              <p>Downloads</p>
              <p className="font-extrabold text-2xl">{singleApp.downloads}</p>
            </div>
            <div>
              <p className="text-2xl">⭐</p>
              <p>Average Rating</p>
              <p className="font-extrabold text-2xl">{singleApp.ratingAvg}</p>
            </div>
            <div>
              <p className="text-2xl">😍 </p>
              <p>Reviews </p>
              <p className="font-extrabold text-2xl">{singleApp.reviews}</p>
            </div>
          </div>

          <button
            onClick={handleInstall}
            disabled={isInstalled}
            className={`bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-3 rounded-2xl text-white font-semibold ${
              isInstalled ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Install Now ({singleApp.size}MB)
          </button>
        </div>
      </div>

      <div className="mt-6 w-11/12 mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Ratings </h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={singleApp.ratings}
            margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="w-11/12 mx-auto mt-8 mb-6">
        <p className="text-5xl font-bold">Description</p>
        <p className="mt-3 text-2xl">{singleApp.description}</p>
      </div>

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

export default AppsDetails;
