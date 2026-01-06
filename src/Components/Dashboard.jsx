import React from "react";
import LatestReport from "./LatestReport";
import Earnings from "./Earnings";
import MonthSales from "./MonthSales";
import Overview from "./Overview";
import TotalSAles from "./TotalSAles";
import PrdctPerf from "./PrdctPerf";

const Dashboard = () => {
  return (
    <div className="w-full md:w-[60rem] xl:w-[90rem] h-full  place-self-center ">
      {/* Section One - Horizontal */}
      <div className="w-full grid grid-cols-2 mt-2">
        <div className="lg:col-span-1 col-span-2 grid grid-rows-2">
          <div className="row-span-1 p-2">
            {/* Latest Report Section */}
            <LatestReport />
          </div>

          <div className="row-span-1  flex">
            <div className="w-[50%] h-full p-2">
                {/* Earnings */}
                <Earnings/>
                </div>

            <div className="w-[50%] h-full p-2">
                {/* Monthly Sales */}
                <MonthSales/>
                </div>
          </div>
        </div>

        <div className="w-full md:h-full h-[18rem] col-span-2 lg:col-span-1">
          {/* SalesOverview */}
          <Overview/>
        </div>
      </div>

      {/* // Section Two  */}

      <div className=" w-full h-fit grid grid-cols-3 mt-2">
        <div className=" md:col-span-1 col-span-3 ">
          {/* TotlaSales */}
          <TotalSAles/>
        </div>
        <div className=" md:col-span-2 col-span-3">
          {/* Product Performance */}
          <PrdctPerf/>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
