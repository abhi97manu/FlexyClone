import React from "react";

const PrdctPerf = () => {
  return (
    <div className="w-full h-full p-6 bg-white rounded-xl shadow-xl m-2">
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1>Product Performance</h1>
          <h1>Ample Admin Vs Pixel Admin</h1>
        </div>
        <div>
          <select
            name="Years"
            id="Years"
            className="w-35 p-2 border-stone-300 border rounded"
          >
            <option value="March 2025">March 2025</option>
            <option value="April 2025">April 2025</option>
            <option value="May 2025">May 2025</option>
          </select>
        </div>
      </div>
      <div className="pt-4">
             <div className="grid font-semibold grid-cols-9 border-b-2 border-stone-200 p-2 items-center ">
                 <h1 className="col-span-4">Assigned</h1>
               
                <h1 className="col-span-2">Name</h1>
                
                <h1 className="col-span-2"> Priority</h1>
                <h1 >Budget</h1>
             </div>
            <AdminDetails name = "Sunil Joshi" desig = "Web Designer" admin = "Elite Admin" prio = "Low" budget = "3.9k"/>
            <AdminDetails name = "Andrew McDownloand" desig = "Product Manager" admin = "Real Homes WP Theme" prio = "Medium" budget = "3.9k"/>
            <AdminDetails name = "Sunil Joshi" desig = "WebDesigner" admin = "Elite Admin" prio = "Low" budget = "3.9k"/>
            <AdminDetails name = "Sunil Joshi" desig = "WebDesigner" admin = "Elite Admin" prio = "Low" budget = "3.9k"/>
            <AdminDetails name = "Sunil Joshi" desig = "WebDesigner" admin = "Elite Admin" prio = "Low" budget = "3.9k"/>
      </div>
    </div>
  );
};

export default PrdctPerf;


const AdminDetails = ({name,desig,admin, prio,budget}) =>{
    return(
        <div className="grid grid-cols-9 border-b-2 border-stone-200 p-2 items-center ">
                <div className="w-8 col-span-1 h-8 rounded-full border"></div>
                <div className="col-span-3">
                    <h1 className="font-semibold">{name}</h1>
                    <h1 className="small_text">{desig}</h1>
                </div>
                <h1 className="col-span-2 small_text">{admin}</h1>
                <div className="h-6 w-fit col-span-2 bg-indigo-600 flex items-center p-2 rounded-md text-white text-xs">
                    <h1>{prio}</h1>
                </div>
                <h1 className="col-span-1">${budget}</h1>
        </div>
    )
}