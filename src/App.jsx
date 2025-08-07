import { useContext, useState, useEffect } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import CreatePost from "./CreatePost";

import PostList from "./PostList";
import { PostListContext } from "./PostListContext";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <div className="flex">
        {/* Fixed Sidebar */}
        <div className="fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white z-40">
          <Sidebar />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 ml-64">
          {/* Fixed Navbar */}
          <div className="fixed top-0  right-0 h-16 bg-dark z-50">
            <Navbar />
          </div>

          <div className="mt-16 p-6">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
