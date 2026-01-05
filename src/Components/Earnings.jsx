import React from "react";

const Earnings = () => {
  return (
    <div className="bg-blue-500 w-full  h-full rounded-xl p-4 text-white ">
      <div className="flex justify-between">
        <h1 className="text-lg">Earnings</h1>
        <div className="rounded-full w-12 h-12 bg-sky-500 text-center text-xl flex  items-center justify-center">
          <h1>$</h1>
        </div>
      </div>
      <div className="mt-3 ">
        <h1 className="text-2xl font-bold">$93,438.78</h1>
        <h1 className="small_text">Monthly Revenue</h1>
      </div>
    </div>
  );
};

export default Earnings;
