import React from "react";
import LatestReport from "./LatestReport";
import Earnings from "./Earnings";
import MonthSales from "./MonthSales";

const Dashboard = () => {
  return (
    <div className="w-full md:w-[60rem] xl:w-[90rem] h-full flex place-self-center ">
      {/* Section One - Horizontal */}
      <div className="w-full md:h-[35%] h-[40%] xl:h-[40%] grid grid-cols-2">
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

        <div className="w-full  border border-green-600 col-span-2 lg:col-span-1">
          {/* SalesOverview */}
        </div>
      </div>

      {/* // Section Two  */}
    </div>
  );
};

export default Dashboard;
