import React from "react";

const TotalSAles = () => {
  return (
    <div className=" h-full p-6 box-border bg-white shadow-xl rounded-xl">
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1 className="text-xl font-semibold">Total Sales</h1>
          <h1 className="small_text">Overview of years</h1>
        </div>
        <div className="">
         <select name="Years" id="Years" className="w-35 p-2 border-stone-300 border rounded">
            <option value="March 2025">March 2025</option>
            <option value="April 2025">April 2025</option>
            <option value="May 2025">May 2025</option>
          </select>
        </div>
      </div>
      <hr className="text-stone-200"></hr>
      
            <div className="flex pt-4 items-center justify-between itms-center">
                <h1 className="small_text">Sales Yearly</h1>
                <h1 className="text-2xl font-bold">8,364,398</h1>
           
      </div>
    </div>
  );
};

export default TotalSAles;
