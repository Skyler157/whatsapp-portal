import React from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom"
import Layout from "../layout/Layout"
import Dashboard from "../pages/dashboard/Dashboard"
import Organizations from "../pages/organizations/Organizations"
import Users from "../pages/users/Users"
import Billing from "../pages/billing/Billing"
import SupportDesk from "../pages/supportDesk/SupportDesk"
import Team from "../pages/team/Team"
import Roles from "../pages/roles/Roles"
import SubscriptionPlans from "../pages/subscriptionPlans/SubscriptionPlans"
import Faqs from "../pages/Faqs/Faqs"
import Reviews from "../pages/reviews/Reviews"
import Settings from "../pages/settings/Settings"

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="organization" element={<Organizations />} />
        <Route path="users" element={<Users />} />
        <Route path="billing" element={<Billing />} />
        <Route path="support-desk" element={<SupportDesk />} />
        <Route path="team" element={<Team />} />
        <Route path="roles" element={<Roles />} />
        <Route path="subscription-plans" element={<SubscriptionPlans />} />
        <Route path="faqs" element={<Faqs />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      {/* Redirect any unknown routes to /dashboard */}
      {/* <Route path="/" element={<Navigate to="/dashboard" replace />} /> */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRouter;
