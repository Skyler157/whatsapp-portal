
import { NavLink } from "react-router-dom";

const Whatsapp = ({ isCollapsed }) => (
  <ul className="space-y-2 p-2">
  
    <h1 className="text-[#796f69] text-sm p-1">WHATSAPP MENU</h1>
    <li>
      <NavLink to="/whatsapp" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
        Dashboard
      </NavLink>
    </li>
    {/* <li>
      <NavLink to="/whatsapp/organizations" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
        Organizations
      </NavLink>
    </li> */}
    {/* <li>
      <NavLink to="/whatsapp/conversations" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
        Chats
      </NavLink>
    </li> */}
    {/* <li>
      <NavLink to="/whatsapp/settings" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Contacts
      </NavLink>
    </li> */}
    {/* <li>
      <NavLink to="/whatsapp/settings" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Campaigns
      </NavLink>
    </li>    */}
     {/* <li>
      <NavLink to="/whatsapp/settings" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Message Templates
      </NavLink>
    </li>  */}
     {/* <li>
      <NavLink to="/whatsapp/settings" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Automation
      </NavLink>
    </li> */}
    {/* <li>
      <NavLink to="/whatsapp/settings" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Support
      </NavLink>
    </li> */}
        <li>
      <NavLink to="/whatsapp/users" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Users
      </NavLink>
    </li> 
    <li>
      <NavLink to="/whatsapp/billing" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Billing
      </NavLink>
    </li>   
     <li>
      <NavLink to="/whatsapp/support-desk" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Support Desk
      </NavLink>
    </li>
     <li>
      <NavLink to="/whatsapp/team" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Team
      </NavLink>
    </li>
    <li>
      <NavLink to="/whatsapp/roles" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Roles
      </NavLink>
    </li>  
      <li>
      <NavLink to="/whatsapp/plans" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Subscription Plans
      </NavLink>
    </li>
    <li>
      <NavLink to="/whatsapp/faqs" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       FAQs
      </NavLink>
    </li>
    <li>
      <NavLink to="/whatsapp/reviews" className="block py-2 px-4 hover:bg-gray-100 rounded-lg text-sm">
       Reviews
      </NavLink>
    </li>   
  </ul>
);

export default Whatsapp;
