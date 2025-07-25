import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  RiBuilding2Line,
  RiHomeLine,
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
  PiUserBold,
  PiUsersThree,
} from "react-icons/pi";
import { MdOutlinePersonPin, MdSupportAgent } from "react-icons/md";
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
          icon={<RiHomeLine size={20} />}
          label="Dashboard"
          to="/dashboard"
          active={activePath === "/dashboard"}
        />
        <SidebarLink
          icon={<RiBuilding2Line size={20} />}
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
          icon={<MdSupportAgent size={20} />}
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
        <div className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded">
          <div className="flex items-center space-x-2">
            <PiUserBold size={40} className="bg-slate-300 rounded-xl p-3" />
            <div className="flex flex-col">
              <div className="text-sm font-semibold">User Name</div>
              <div className="text-xs text-gray-500 hover:border-b border-black cursor-pointer">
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
