import React from "react";
import img from "../Images/error-404.png";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="bg-white min-h-screen flex items-center justify-center">
      <div className="w-7/12 p-2 text-center">
        <img className="w-6/12 mx-auto" src={img} alt="404 Error" />
        <p className="text-2xl font-semibold mt-4">Oops, Page not found</p>
        <p className="text-gray-400 mt-2">
          The page you are looking for is not available.
        </p>
        <Link
          to="/"
          className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-full text-white font-bold hover:scale-105 transition-transform"
        >
          Go Home!
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
