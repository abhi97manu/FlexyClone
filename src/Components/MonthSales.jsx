import React from "react";

const MonthSales = () => {
  return (
    <div className=" bg-white w-full h-full shadow-lg p-5 rounded-xl">
      <div className="flex justify-between">
        <div>
          <h1 className="small_text ">Monthly Sales</h1>
          <h1 className="text-xl font-semibold">3,246</h1>
        </div>
        <div className="rounded-full w-12 h-12 bg-amber-400 text-white text-center text-xl flex  items-center justify-center">
          <h1>$</h1>
        </div>
      </div>
      <div>

        {/* Graph */}
      </div>
    </div>
  );
};

export default MonthSales;
