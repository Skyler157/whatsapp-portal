// import React from "react";
import logo from "../assets/logo.png";
// import { 
//   MessageCircle, 
//   Send, 
//   Users, 
//   BarChart3, 
//   Settings, 
//   Phone, 
//   Video, 
//   Image, 
//   FileText, 
//   Bell,
//   Activity,
//   Zap,
//   Mail,
//   Globe,
//   ChevronRight,
//   Power,
//   PowerOff 
// } from 'lucide-react';

// import { NavLink } from "react-router-dom";
// import {
//   // BsFillGearFill,
//   // BsFillGrid3X3GapFill,
//   BsListCheck,
//   // BsMenuButtonWideFill,
//   BsPeopleFill,
// } from "react-icons/bs";
// import { FiMenu, FiHome } from "react-icons/fi";
// import { IoGameController } from "react-icons/io5";

// const menuItems = [
//   { icon: <FiHome size={24} />, label: "Dashboard", path: "/" },
//   { icon: <IoGameController size={24} />, label: "Games", path: "/games" },
//   // { icon: <BsFillGrid3X3GapFill size={24} />, label: "Categories", path: "/categories" },
//   { icon: <BsPeopleFill size={24} />, label: "Players", path: "/players" },
//   { icon: <BsListCheck size={24} />, label: "Transactions", path: "/transactions" },
//   // { icon: <BsMenuButtonWideFill size={24} />, label: "Reports", path: "/reports" },
//   // { icon: <BsFillGearFill size={24} />, label: "Settings", path: "/settings" },
// ];

// const channels=[
//   {
//   id:1,
//   name:"Whatsapp",
//   color:"bg-green-500",
//   icon:<MessageCircle size={24} />,
//   active:true
//   // tabs:[
  
//   // ]

//   },
//   {

//   }
// ]

// const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
//   return (
//     <div
//       className={`fixed top-0 left-0 h-screen bg-white p-4 flex flex-col transition-all duration-300 ${
//         isCollapsed ? "w-20" : "w-60"
//       }`}
//     >
      // {/* Sidebar Toggle Button */}
      // <button
      //   className=" p-2  flex items-center justify-between cursor-pointer"
      //   onClick={() => setIsCollapsed(!isCollapsed)}
      // >
      //   {!isCollapsed && <img src={logo} alt="Logo" className="h-32 " />}
      //   <FiMenu size={30} />
      // </button>

//       {/* Menu Items */}
//       <ul className="flex flex-col space-y-4 ">
//         {menuItems.map((item, index) => (
//           <li key={index} className="relative group">
//             <NavLink
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center space-x-2 p-2 rounded-md transition-all duration-200 ${
//                   isActive ? "bg-ye llow-500 text-black font-bold" : "hover:bg-gray-700"
//                 }`
//               }
//             >
//               {item.icon}
//               {!isCollapsed && <span >{item.label}</span>}
//             </NavLink>

//             {/* Tooltip (Only visible when collapsed) */}
//             {isCollapsed && (
//               <span className="absolute left-12 bg-black text-white text-sm px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 {item.label}
//               </span>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Sidebar;


import { NavLink, useLocation } from "react-router-dom";
import Whatsapp from "../components/channel-tabs/Whatsapp";
import Telegram from "../components/channel-tabs/Telegram";
import {useNavigate} from "react-router-dom";
import { 
  MessageCircle, 
  Send, 

} from 'lucide-react';


const Sidebar = ({ isCollapsed ,setIsCollapsed}) => {
  const location = useLocation();
  const navigate=useNavigate();

  const currentPath = location.pathname;
  let TabsComponent = null;

  if (currentPath.startsWith("/whatsapp")) {
    TabsComponent = Whatsapp;
  } else if (currentPath.startsWith("/telegram")) {
    TabsComponent = Telegram;
  } 
  

  
  const channels=[
    {
      id: 1,
      name: "Whatsapp",
      color: "bg-green-500",
      icon: <MessageCircle size={24} />,
      active: currentPath.startsWith("/whatsapp"),
      isSubscribed: true
    },
    {
      id: 2,
      name: "Telegram",
      color: "bg-blue-500",
      icon: <Send size={24} />, 
      active: currentPath.startsWith("/telegram"),
      isSubscribed: false
    }
  ]

  const selectChannel = (channelName) => {  

    if (channelName === "Whatsapp") {
     navigate("/whatsapp");
    } else if (channelName === "Telegram") {
    navigate("/telegram");
    }
  }

  return (     
    <div className={`bg-white fixed top-0 left-0 h-full shadow-md z-50 transition-all duration-300  ${isCollapsed ? "w-20" : "w-60"}`}>
  <div  className="p-2 border-b flex items-center justify-between cursor-pointer">
    <img src={logo} alt=""  className="w-36 h-42"/>
          {/* Sidebar Toggle Button */}
          {/* <button
        className=" p-2  flex items-center justify-between cursor-pointer"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {!isCollapsed && <img src={logo} alt="Logo" className="h-32 " />}
        <AlignJustify size={30} />
      </button> */}
  </div>
  <h1 className="text-[#796f69] text-sm p-2">CHANNELS</h1>

<div className="space-y-2 border-b  px-2 py-4">
        {channels.map((channel) => {
          const isDisabled = !channel.isSubscribed;
          const buttonClasses = `
            w-full text-start px-2 py-1 flex space-x-2 items-center rounded-md transition
            ${
              channel.active && channel.isSubscribed
                ? `${channel.color} text-white`
                : isDisabled
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "hover:bg-gray-100 text-gray-700"
            }
          `;
          const iconWrapperClasses = `
            p-0.5 rounded-md flex items-center justify-center
            ${
              isDisabled
                ? "bg-gray-400 text-gray-300"
                : channel.color + " text-white"
            }
          `;

          return (
            <button
              key={channel.id}
              className={buttonClasses}
              disabled={isDisabled}
              onClick={()=>selectChannel(channel.name)}
            >
              <span className={iconWrapperClasses}>{channel.icon}</span>
              <span>{channel.name}</span>
            </button>
          );
        })}
      </div>


      {TabsComponent && <TabsComponent isCollapsed={isCollapsed} />}
    </div>
  );
};

export default Sidebar;

