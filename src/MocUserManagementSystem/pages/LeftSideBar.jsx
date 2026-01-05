import React from "react";
import { Link } from "react-router-dom";
import Button from "./Customized_Components/Button";

const LeftSideBar = () => {

    const leftSideBarItems = [
    { name: "Dashboard", link: "/dashboard" },
    { name: "Products", link: "/products" },
    { name: "Billing", link: "/billing" },
    { name: "Stocks", link: "/stocks" },
    { name: "Reports", link: "/reports" },
    { name: "Settings", link: "/settings" },
];


  return (
    <div className="h-160 overflow-y-auto pr-2 space-y-3">
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-bold mb-2 text-white">Menu</h2>

       {leftSideBarItems.map((item, index) => (
        <Link key={index} to={item.link}>
            <button className="p-2 w-full rounded bg-sky-950 text-white hover:bg-slate-200 hover:text-black transition">
            {item.name}
            </button>
        </Link>
        ))}
       
      </div>

      <div className="flex flex-col gap-3 mt-6">
        <h2 className="text-lg font-semibold">Quick Actions</h2>
        <Button>Add Item</Button>
        <Button variant="secondary">Bulk Delete</Button>
        <Button variant="outline">Export</Button>
      </div>
    </div>
  );
};

export default LeftSideBar;
