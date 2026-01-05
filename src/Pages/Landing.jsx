import React from "react";
import Navbar from "../Components/Navbar";
import SideBar from "../Components/SideBar";
import Dashboard from "../Components/Dashboard";

const Landing = () => {
  return (
    <div className=" flex h-screen w-full ">
      <SideBar />
      <div className="w-full ">
        <Navbar />
        <Dashboard />
      </div>
    </div>
  );
};

export default Landing;
