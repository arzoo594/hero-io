import React from "react";
import { RiSignalWifiErrorFill } from "react-icons/ri";
import { Link } from "react-router";
const AppsNotFound = () => {
  return (
    <div>
      <p>
        <RiSignalWifiErrorFill />
      </p>
      <p>App Is Not Found</p>
      <p>The app you are looking for does not exist or has been remove</p>
      <Link to="/" className="">
        Back to Home
      </Link>
    </div>
  );
};

export default AppsNotFound;
