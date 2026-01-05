import React, { useState } from "react";
import LeftSideBar from "./pages/LeftSideBar.jsx";
import RightSideBar from "./pages/RightSIdeBar.jsx";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-slate-100">
      {/* Top bar toggle buttons for small screens */}
      <div className="flex justify-between p-4 bg-zinc-900 text-slate-100 md:hidden">
        <button
          onClick={() => setShowLeft(!showLeft)}
          className="px-3 py-1 bg-zinc-800 rounded hover:bg-zinc-700"
        >
          Left Sidebar
        </button>
        <span className="font-bold">Dashboard</span>
        <button
          onClick={() => setShowRight(!showRight)}
          className="px-3 py-1 bg-zinc-800 rounded hover:bg-zinc-700"
        >
          Right Sidebar
        </button>
      </div>

      <div className="relative flex-1 flex justify-center p-4 md:p-6">
        <div className="w-full md:grid md:grid-cols-12 md:gap-6 lg:gap-8">
          <aside
            className={`md:col-span-3 bg-zinc-900 border border-zinc-800 rounded-xl p-4
              fixed top-0 left-0 h-full w-64 z-50 transition-transform transform
              ${showLeft ? "translate-x-0" : "-translate-x-full"} 
              md:translate-x-0 md:static md:h-auto md:w-auto`}
          >
            <LeftSideBar />
          </aside>

          <main className="md:col-span-6 bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <Outlet />
          </main>

          <aside
            className={`md:col-span-3 bg-zinc-900 border border-zinc-800 rounded-xl p-4
              fixed top-0 right-0 h-full w-64 z-50 transition-transform transform
              ${showRight ? "translate-x-0" : "translate-x-full"} 
              md:translate-x-0 md:static md:h-auto md:w-auto`}
          >
            <RightSideBar />
          </aside>

          {(showLeft || showRight) && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              onClick={() => {
                setShowLeft(false);
                setShowRight(false);
              }}
            />
          )}
        </div>
      </div>

      <footer className="w-full bg-zinc-900 border-t border-zinc-800 text-center p-4 text-slate-400">
        @SamailKais Brand
      </footer>
    </div>
  );
};

export default Layout;
