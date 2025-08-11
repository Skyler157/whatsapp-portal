import Chat from "../../pages/telegram/chat/Chat";
import Dashboard from "../../pages/telegram/dashboard/Dashboard";




export const telegramRoutes = [
    { path: "/telegram", element: <Dashboard /> },
    { path: "chat", element: <Chat /> },
];
