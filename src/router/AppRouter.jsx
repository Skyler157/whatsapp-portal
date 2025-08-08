//  import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";

// import Dashboard from "../pages/dashboard/Dashboard";
// import Organizations from "../pages/organizations/Organizations";
// import Users from "../pages/users/Users";
// import Billing from "../pages/billing/Billing";
// import SupportDesk from "../pages/supportDesk/SupportDesk";
// import Team from "../pages/team/Team";
// import Roles from "../pages/roles/Roles";
// import CreateRole from "../pages/roles/CreateRole";
// import SubscriptionPlans from "../pages/subscriptionPlans/SubscriptionPlans";
// import Faqs from "../pages/Faqs/Faqs";
// import Reviews from "../pages/reviews/Reviews";
// import Settings from "../pages/settings/Settings";
// import TicketDetails from "../pages/supportDesk/TicketDetails";
// import Login from "../Auth/Login";
// import Reset from "../Auth/Reset";
// import Logon from "../Auth/Logon";
// import MultiChannelDashboard from "../pages/Test";
// import Index from "../layout/Index";


// const AppRouter = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Index />}>
//          <Route index element={<Navigate to="dashboard" replace />} />
//         <Route path="dashboard" element={<Dashboard />} />
//         <Route path="organizations" element={<Organizations />} />
//         <Route path="organizations/create" element={<Organizations />} />
//         <Route path="users" element={<Users />} />
//         <Route path="billing" element={<Billing />} />
//         <Route path="support-desk" element={<SupportDesk />} />
//         <Route path="support-desk/ticket/:id" element={<TicketDetails />} /> 
//         <Route path="team" element={<Team />} />
//         <Route path="roles" element={<Roles />} />
//         <Route path="roles/create" element={<CreateRole />} />
//         <Route path="subscription-plans" element={<SubscriptionPlans />} />
//         <Route path="faqs" element={<Faqs />} />
//         <Route path="reviews" element={<Reviews />} />
//         <Route path="settings" element={<Settings />} />

//         <Route path="channel" element={<MultiChannelDashboard />} /> 
  

//       </Route>
//       {/* Redirect any unknown routes to /dashboard */}
//       {/* <Route path="/" element={<Navigate to="/dashboard" replace />} /> */}
//       {/* <Route path="*" element={<Navigate to="/login" replace />} /> */}
//       <Route path="login" element={<Login />} />
//       <Route path="logon" element={<Logon />} />
//       <Route path="reset" element={<Reset />} />
//       {/* Catch-all route to redirect to login if no match found */}
//     </Routes>
//   );
// };

// export default AppRouter;




import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { whatsappRoutes } from "../channels/whatsapp/Routes";
import Index from '../layout/Index';
import { telegramRoutes } from '../channels/telegram/routes';
import Register from '../Auth/Register';
import Login from '../Auth/Login';
import Reset from '../Auth/Reset';

const AppRouter = () => {

   const appRoutes = [
    {
      path: "/whatsapp",
      element: <Index/>,
      children: whatsappRoutes,
    }, 
    {
      path: "/telegram",
      element: <Index />,
      children: telegramRoutes,
    },
    // {
    //   path: "/wechat",
    //   element: <Index />,
    //   children: wechatRoutes,
    // },
  ];
  return (
    <BrowserRouter>
    <Routes>
      {appRoutes.map((route, idx) => (
        <Route key={idx} path={route.path} element={route.element}>
          {route.children.map((child, cIdx) => (
            <Route key={cIdx} path={child.path} element={child.element} />
          ))}
        </Route>
      ))}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login  />} />
      <Route path="/reset" element={<Reset  />} />


    </Routes>
  </BrowserRouter>
  )
}

export default AppRouter


