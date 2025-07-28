import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  RiShoppingBag4Line,
  RiLogoutBoxLine,
  RiTeamLine,
} from "react-icons/ri";
import {
  PiChats,
  PiCreditCard,
  PiCreditCardFill,
  PiPlayFill,
  PiStar,
  PiUsersThree,
} from "react-icons/pi";
import { MdOutlinePersonPin } from "react-icons/md";
import { GiSettingsKnobs } from "react-icons/gi";

const SidebarLink = ({ icon, label, to, active }) => (
  <Link
    to={to}
    className={`flex items-center space-x-3 px-3 py-2 rounded transition duration-150 ${
      active
        ? "bg-[rgb(89,86,161)] text-white font-semibold hover:bg-gray-100 hover:text-black"
        : "hover:bg-gray-100"
    }`}
  >
    {icon && <div>{icon}</div>}
    <span>{label}</span>
  </Link>
);

const Sidebar = () => {
  const location = useLocation();
  const [activePath, setActivePath] = useState(location.pathname);

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);

  return (
    <div className="w-64 h-screen flex flex-col bg-white text-sm font-normal">
      {/* Logo & Language Selector */}
      <div className="flex items-center px-4 py-4">
        <Link to="/dashboard">
          <img src={logo} alt="Logo" className="w-24" />
        </Link>
        <div className="relative px-3">
          🌐
          <select
            className="text-xs bg-transparent font-thin cursor-pointer outline-none"
            defaultValue="EN"
          >
            <option value="EN">EN</option>
            <option value="SW">FR</option>
            <option value="SW">ESP</option>
          </select>
        </div>
      </div>

      {/* Scrollable middle nav section */}
      <div className="flex-1 overflow-y-auto px-4 space-y-1">
        <SidebarLink
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={20}
              height={20}
              viewBox="0 0 24 24"
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 19v-6.733a4 4 0 0 0-1.245-2.9L13.378 3.31a2 2 0 0 0-2.755 0L4.245 9.367A4 4 0 0 0 3 12.267V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2"
              ></path>
            </svg>
          }
          label="Dashboard"
          to="/dashboard"
          active={activePath === "/dashboard"}
        />
        <SidebarLink
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={20}
              height={20}
              viewBox="0 0 24 24"
            >
              <g fill="none" fillRule="evenodd">
                <path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"></path>
                <path
                  fill="currentColor"
                  d="M17 3.722v5.497l2.864.716A1.5 1.5 0 0 1 21 11.39V19a1 1 0 1 1 0 2H3a1 1 0 1 1 0-2v-7.69a1.5 1.5 0 0 1 .83-1.343L7 8.382V6.347a1.5 1.5 0 0 1 .973-1.405l7-2.625A1.5 1.5 0 0 1 17 3.722m-2 .721l-6 2.25V19h6zm2 6.838V19h2v-7.22zm-10-.663l-2 1V19h2z"
                ></path>
              </g>
            </svg>
          }
          label="Organizations"
          to="/organizations"
          active={activePath === "/organization"}
        />
        <SidebarLink
          icon={<PiUsersThree size={20} />}
          label="Users"
          to="/users"
          active={activePath === "/users"}
        />
        <SidebarLink
          icon={<PiCreditCard size={20} />}
          label="Billing"
          to="/billing"
          active={activePath === "/billing"}
        />
        <SidebarLink
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={20}
              height={20}
              viewBox="0 0 24 24"
            >
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
              >
                <path d="M17 10.805c0-.346 0-.519.052-.673c.151-.448.55-.621.95-.803c.448-.205.672-.307.895-.325c.252-.02.505.034.721.155c.286.16.486.466.69.714c.943 1.146 1.415 1.719 1.587 2.35c.14.51.14 1.044 0 1.553c-.251.922-1.046 1.694-1.635 2.41c-.301.365-.452.548-.642.655a1.27 1.27 0 0 1-.721.155c-.223-.018-.447-.12-.896-.325c-.4-.182-.798-.355-.949-.803c-.052-.154-.052-.327-.052-.673zm-10 0c0-.436-.012-.827-.364-1.133c-.128-.111-.298-.188-.637-.343c-.449-.204-.673-.307-.896-.325c-.667-.054-1.026.402-1.41.87c-.944 1.145-1.416 1.718-1.589 2.35a2.94 2.94 0 0 0 0 1.553c.252.921 1.048 1.694 1.636 2.409c.371.45.726.861 1.363.81c.223-.018.447-.12.896-.325c.34-.154.509-.232.637-.343c.352-.306.364-.697.364-1.132z"></path>
                <path d="M5 9c0-3.314 3.134-6 7-6s7 2.686 7 6m0 8v.8c0 1.767-1.79 3.2-4 3.2h-2"></path>
              </g>
            </svg>
          }
          label="Support Desk"
          to="/support-desk"
          active={
            activePath === "/support-desk" ||
            activePath.startsWith("/support-desk/ticket")
          }
        />
        <SidebarLink
          icon={<RiTeamLine size={20} />}
          label="Teams"
          to="/team"
          active={activePath === "/team"}
        />

        <hr className="border-gray-300 my-3 w-40" />

        <SidebarLink
          icon={<MdOutlinePersonPin size={20} />}
          label="Roles"
          to="/roles"
          active={activePath === "/roles"}
        />
        <SidebarLink
          icon={<PiCreditCardFill size={20} />}
          label="Subscription Plans"
          to="/subscription-plans"
          active={activePath === "/subscription-plans"}
        />
        <SidebarLink
          icon={<PiChats size={20} />}
          label="FAQs"
          to="/faqs"
          active={activePath === "/faqs"}
        />
        <SidebarLink
          icon={<PiStar size={20} />}
          label="Reviews"
          to="/reviews"
          active={activePath === "/reviews"}
        />
        <SidebarLink
          icon={<GiSettingsKnobs size={20} />}
          label="Settings"
          to="/settings"
          active={activePath === "/parameters"}
        />
      </div>

      {/* Footer Actions */}
      <div className="px-4 py-3 space-y-3">
        <Link to="/addons" className="block">
          <div className="flex items-center justify-between border-2 border-black rounded px-3 py-2 cursor-pointer">
            <div className="flex items-center">
              <RiShoppingBag4Line size={20} className="mr-2" />
              <span>Addons</span>
            </div>
            <PiPlayFill size={10} className="ml-2" />
          </div>
        </Link>
        <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg ">
          <div className="flex items-center space-x-2">
            {/* <PiUserBold size={40} className="bg-slate-300 rounded-xl p-3" /> */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={33}
              height={33}
              viewBox="0 0 24 24"
              className="bg-slate-200 rounded-xl p-2"
            >
              <g fill="none" stroke="currentColor" strokeWidth={1.5}>
                <circle cx={12} cy={6} r={4}></circle>
                <path
                  strokeLinecap="round"
                  d="M19.998 18q.002-.246.002-.5c0-2.485-3.582-4.5-8-4.5s-8 2.015-8 4.5S4 22 12 22c2.231 0 3.84-.157 5-.437"
                ></path>
              </g>
            </svg>
            <div className="flex flex-col">
              <div className=" font-semibold">User Name</div>
              <div className="text-xs text-gray-500 hover:underline cursor-pointer">
                View Profile
              </div>
            </div>
          </div>
          <RiLogoutBoxLine size={20} className="cursor-pointer " />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
