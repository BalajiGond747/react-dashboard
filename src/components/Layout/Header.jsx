import React from "react";
import {
  Bell,
  ChevronDown,
  Filter,
  Menu,
  Plus,
  Settings,
  Sun,
} from "lucide-react";
import { Search } from "lucide-react";

function Header({  onToggleSidebar }) {
  return (
    <div className="bg-blue/95 dark:bg-slate-900/90  backdrop-blur-sm border-b border-slate-300 dark:border-slate-700/50 px-6 py-5">
      <div className="flex items-center justify-between">
        {/* { left section} */}
        <div className="flex items-center space-x-4">
          <button
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            onClick={onToggleSidebar}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden md:block">
            <h1 className="text-2xl font-black text-slate-800 dark:text-white">
              Dashboard
            </h1>
            <p>Welcome back, Balaji ! here's what's happening today</p>
          </div>
        </div>

        {/* { center} */}
        <div className=" flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className=" w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-900 " />
            <input
              type="text"
              placeholder=" Search anything"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100   focus:outline-none border-2 border-blue-700 rounded-xl text-slate-800 dark:text-white placeholder-slate-800 "
            />

            <button className=" absolute right-2 top-1/2 transform -translate-y-1/2  p-1.5 text-slate-400">
              <Filter />
            </button>
          </div>
        </div>

        {/* {right} */}
        <div className="flex itmes-center space-x-3">
          {/* { quick action} */}
          <button className=" hidden lg:flex itmes-center space-x-2 py-2 px-2 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-a ">
            <Plus className="w-4 h-4" />
            <span className=" text-sm font-medium"></span>
          </button>
          {/* {Toggle} */}

          <button className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Sun className="w-5 h-5" />
          </button>
          

          {/* {notification} */}
          <button className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-5 h-5 " />
            <span className="absolute -top-1 w-5  h-5 bg-red-500 text-white text-xs rounded-full flex itmes-center- justify-center">
              3
            </span>
          </button>
          {/* { setting} */}
          <button className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Settings className="w-5 h-5" />
          </button>

          {/* { user profile} */}
          <div className="flex itmes-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-700">
            <img
              src="profile.jpg"
              alt="user"
              className="w-8 h-8 rounded-full ring-2 ring-blue-500"
            />
            <div className="hidden md:block">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {" "}
                Balaji Gond
              </p>
              <p className=" text-xs text-slate-500 dark:text-slate-400">
                Administrator
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
