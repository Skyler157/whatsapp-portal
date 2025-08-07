

import React from "react";

import { 
    MessageCircle, 
    Send, 
    Users, 
    BarChart3, 
    Settings, 
    Phone, 
    Video, 
    Image, 
    FileText, 
    Bell,
    Activity,
    Zap,
    Mail,
    Globe,
    ChevronRight,
    Power,
    PowerOff
  } from 'lucide-react';
import { useLocation } from "react-router-dom";

const Navbar= ({ isCollapsed }) => {
  const location = useLocation()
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

  // console.log("Current channel",currentChannel)

  const subPathArray = currentPath.split('/').filter(Boolean).slice(1);
  console.log("Sub Path Array", subPathArray)

    return (
        <div
            className={`fixed top-0 h-20 bg-white text-black flex items-center justify-between px-6 transition-all duration-300 z-50 ${
                isCollapsed ? "left-20 w-[calc(100%-80px)]" : "left-60 w-[calc(100%-240px)]"
            }`}
        >
        <div className="flex items-center space-x-4">
            <div className={`w-10 h-10  rounded-lg flex items-center justify-center ${currentChannel.color}`}>
            {/* <MessageCircle className="w-6 h-6 text-white" /> */}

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
    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
      <Settings className="w-5 h-5" />
    </button>
  </div>
        </div>
    );
};

export default Navbar;

{/* <div className="bg-white border-b px-8 py-4">
<div className="flex items-center justify-between">
  <div className="flex items-center space-x-4">
    <div className={`w-10 h-10 ${currentChannel.color} rounded-lg flex items-center justify-center`}>
      
    </div>
    <div>
      <h1 className="text-2xl font-bold text-gray-900">
        {currentChannel.name}
      </h1>
      <div className="flex items-center space-x-2">
        <span className={`inline-block w-2 h-2 rounded-full ${
          currentChannel.active ? 'bg-green-400' : 'bg-gray-400'
        }`}></span>
        <span className="text-sm text-gray-600 capitalize">
          {activeTab} • {currentChannel.active ? '    ' : 'Inactive'}
        </span>
      </div>
    </div>
  </div>
  <div className="flex items-center space-x-3">
    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
      <Bell className="w-5 h-5" />
    </button>
    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
      <Settings className="w-5 h-5" />
    </button>
  </div>
</div>
</div> */}