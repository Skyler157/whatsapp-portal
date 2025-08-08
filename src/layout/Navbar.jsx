

import React, { useState } from "react";
import profileLogo from "../assets/profile.png";

import { 
    MessageCircle, 
    Send, 
    Settings,
    Bell,
    LogOut
  } from 'lucide-react';
import { useLocation, useNavigate } from "react-router-dom";

const Navbar= ({ isCollapsed }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation()
  const navigate=useNavigate()
  const currentPath = location.pathname;
  // console.log("Current path",currentPath)
  let activeTab = "Whatsapp";
  if (currentPath.startsWith("/telegram")) {
    activeTab = "Telegram";
  }
  const currentChannel = {
    name: activeTab,
    color: activeTab === "Whatsapp" ? "bg-green-500" : "bg-blue-500",
    active: true ,
    icon:activeTab === "Whatsapp" ?  <MessageCircle size={24} className="text-white" /> :  <Send size={24} className="text-white" />
  };


  const subPathArray = currentPath.split('/').filter(Boolean).slice(1);
  // console.log("Sub Path Array", subPathArray)

    return (
        <div
            className={`fixed top-0 h-20 bg-white text-black flex items-center justify-between px-6 transition-all duration-300 z-50 ${
                isCollapsed ? "left-20 w-[calc(100%-80px)]" : "left-60 w-[calc(100%-240px)]"
            }`}
        >
        <div className="flex items-center space-x-4">
            <div className={`w-10 h-10  rounded-lg flex items-center justify-center ${currentChannel.color}`}>
          

{currentChannel.icon}           
 </div>
            <div className="text-lg font-semibold">
            <p className="text-2xl font-bold text-gray-900">{currentChannel.name}</p>
{
                subPathArray.length > 0 ? ( 
                    <p className="text-sm text-gray-600 capitalize">
                        {subPathArray.join(" > ")}
                    </p>
                ) : (
                    <p className="text-sm text-gray-600">Dashboard</p>
                )
}
            {/* <p className="text-sm text-gray-600">Active</p> */}
            </div>

        </div>

        <div className="flex items-center space-x-3">
    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
      <Bell className="w-5 h-5" />
    </button>
    {/* <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
      <Settings className="w-5 h-5" />
    </button> */}
        <div className="relative">
          <button 
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Settings className="w-5 h-5" />
          </button>
          
          {isDropdownOpen && (
            <>
              {/* Backdrop to close dropdown when clicking outside */}
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setIsDropdownOpen(false)}
              ></div>
              
              {/* Dropdown menu */}
              <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
<div className="p-2 flex items-center space-x-2 border-b">
  <img src={profileLogo}  className="w-9" alt="" />
  <div>
 <p className="text-sm">John Doe</p>
<p className="text-xs text-gray-400">johndoe@gmail.com</p>

  </div>
</div>
                <a 
                  href="#" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Profile 
                </a>
                <a
                 
                  href="#" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Settings
                </a>
                <a
                 
                 href="#" 
                 className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                 onClick={() => setIsDropdownOpen(false)}
               >
                 Help & support

                 
               </a>
                <hr className="my-2 border-gray-200" />
<div className="p-2 flex items-center space-x-2 hover:bg-red-100 cursor-pointer transition-colors" onClick={() => navigate("/login")} >
  <LogOut/>
  <p>   Logout</p>

</div>
              </div>
            </>
          )}
        </div>


  </div>
        </div>
    ); 
};

export default Navbar;

