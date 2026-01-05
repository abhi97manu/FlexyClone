import React, { useState } from "react";

const SideBar = () => {
  const [togl_side, setTogl_side] = useState(false);

  return (
    <div className=" relative w-26 h-full sidebar lg:flex hidden ">
      <div  className={` box-border px-9 h-full absolute sidebar ${togl_side ? "slide" : ""}`} onMouseEnter={() => {
          setTogl_side(true);
        }}
        onMouseLeave={() => {
          setTogl_side(false);
        }}
      >
        <div className="flex my-4 gap-1  ">
          <img src="./Flexicon.png" alt="Icon" className="h-6 "></img>
          {/* <h1 className="text-2xl font-bold ">Flexy</h1> */}
        </div>
        <div className="my-4">
          {togl_side ? <h1>Home</h1> : <h1 className="ml-2">...</h1>}
        </div>
        <div className="absolute ">
          <SideComp togl_side={togl_side} name={"Analytics"} Icon={pieIcon} />
          <SideComp togl_side={togl_side} name={"eCommerce"} Icon={carticon} />
        </div>
      </div>
    </div>
  );
};

export default SideBar;

function SideComp({ togl_side, name, Icon }) {
  return (
  
      <div className={`${togl_side ? "flex" : ""} gap-2 my-4 p-2 items-center border rounded-md`}>
        {Icon}
        {togl_side && <h1> {name}</h1>}
       
      </div>
   
  );
}

const pieIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2a10 10 0 0 1 10 10h-8V2z"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" />
  </svg>
);

const carticon = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org2000/svg"
  >
    <path
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m14-9l2 9M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);
