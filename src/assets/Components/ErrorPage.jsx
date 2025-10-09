import React from "react";
import img from "../Images/error-404.png";
import { Link } from "react-router";
const ErrorPage = () => {
  return (
    <div className="bg-white">
      <div className="w-7/12 p-2 mx-auto ">
        <img className="w-6/12 mx-auto" src={img} alt="" />
        <p className="text-2xl font-semibold text-center  mt-2">
          Oops,Page not found
        </p>
        <p className="text-gray-400 text-center  mt-2">
          The page you are looking for is not available.
        </p>
        <Link
          className="p-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-full text-white font-bold mb-2 flex justify-center pb-2 mt-2"
          to="/"
        >
          Go Home!
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
