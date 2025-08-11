
import Billing from "../../pages/whatsapp/billing/Billing";
import Roles from "../../pages/whatsapp/roles/Role";
import Team from "../../pages/whatsapp/team/Team";
import SupportDesk from "../../pages/whatsapp/support-desk/SupportDesk";
import Users from "../../pages/whatsapp/users/Users";
import Dashboard from "../../pages/whatsapp/dashboard/Dashboard";
import SubscriptionPlans from "../../pages/whatsapp/subscription/Subscription";
import Faqs from "../../pages/whatsapp/faqs/Faqs";
import Reviews from "../../pages/whatsapp/reviews/Reviews";


export const whatsappRoutes = [
  { path: "/whatsapp", element: <Dashboard /> },
  { path: "/whatsapp/users", element: <Users /> },
  { path: "/whatsapp/billing", element: <Billing /> },
  { path: "/whatsapp/support-desk", element: <SupportDesk /> },
  { path: "/whatsapp/roles", element: <Roles /> },
  { path: "/whatsapp/team", element: <Team /> },
  { path: "/whatsapp/plans", element: <SubscriptionPlans /> },
  { path: "/whatsapp/faqs", element: <Faqs /> },
  { path: "/whatsapp/reviews", element: <Reviews /> },




];
