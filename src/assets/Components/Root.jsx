import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router";

const Root = () => {
  return (
    <div className="">
      <Navbar></Navbar>
      <main className="min-h-[calc(100vh-245px)]">
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </div>
  );
};

export default Root;
