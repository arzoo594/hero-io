import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router";
import LoadingSpinner from "./LoadingSpinner";

const Root = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <Navbar />
      {loading ? (
        <div className="flex justify-center items-center min-h-[calc(100vh-245px)]">
          <LoadingSpinner />
        </div>
      ) : (
        <main className="min-h-[calc(100vh-245px)]">
          <Outlet />
        </main>
      )}
      <Footer />
    </div>
  );
};

export default Root;
