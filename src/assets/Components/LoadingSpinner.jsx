import React from "react";
import img from "../Images/logo.png";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <img src={img} alt="Loading..." className="w-24 h-24" />
      <p className="text-4xl font-bold">Loading</p>
    </div>
  );
};

export default LoadingSpinner;
