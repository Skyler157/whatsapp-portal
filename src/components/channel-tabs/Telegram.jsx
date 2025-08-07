
import { NavLink } from "react-router-dom";

const Telegram = ({ isCollapsed }) => (
  <ul className="space-y-2 p-2">
        <h1 className="text-[#796f69] text-sm p-1">TELEGRAM MENU</h1>
    <li>
      <NavLink to="/telegram" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
        Dashboard
      </NavLink>
    </li>

    <li>
      <NavLink to="/telegram/chat" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
        Chat
      </NavLink>
    </li>
  </ul>
);

export default Telegram;
