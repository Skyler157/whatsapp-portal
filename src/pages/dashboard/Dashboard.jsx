import {
  ArrowUpRight,
  ArrowUpRightFromSquare,
  CalendarDays,
} from "lucide-react";
import DashChart from "../../components/DashChart";
import { RiWhatsappFill } from "react-icons/ri";
import { TbArrowWaveRightUp, TbArrowZigZag } from "react-icons/tb";

const Dashboard = () => {
  return (
    <div className="p-6 mx-40 space-y-6">
      <div className="text-xl font-semibold">Dashboard</div>
      <div className="text-xl">Welcome back, Netanyahu 👋</div>

      <div className="flex space-x-4 mt-4">
        <button className="bg-blue-950 text-white px-4 py-2 rounded-lg">
          Add Organization
        </button>
        <button className="bg-blue-950 text-white px-4 py-2 rounded-lg">
          Add User
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6">
        {[
          { label: "Total Revenue", count: 12 },
          { label: "Active Users", count: 23 },
          { label: "Open Tickets", count: 12 },
          { label: "Total Messages", count: 27 },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl text-left">
            <div className="text-sm text-gray-500">{stat.label}</div>
            <div className="text-lg font-semibold text-gray-600">
              {stat.count}
            </div>
            <div className="mt-2 text-[#5857A1] text-xs underline cursor-pointer">
              {/* View {stat.label} */}
              View All
            </div>
            <ArrowUpRight size={15} className=""/>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 py-9">
        <div className="col-span-2 p-1">
          <DashChart />
        </div>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm font-semibold">Active Subscription</div>
                <div className="text-xs text-gray-500">
                  Your subscription expires on 2025-03-01 06:09:15
                </div>
              </div>
              <CalendarDays className="text-[#5857A1]" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm font-semibold">Setup Whatsapp</div>
                <div className="text-xs text-gray-500">
                  Setup your whatsapp API to start using your instance.
                </div>
              </div>
              <RiWhatsappFill size={30} className="text-green-500" />
            </div>
            <button className="mt-2 bg-green-500 text-white px-3 py-1 rounded-md text-sm flex">
              Setup Whatsapp <div className="hover:translate-x-1 px-1">→</div>
            </button>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-sm font-semibold mb-1">Campaigns</div>
            <div className="text-xs text-gray-500 mb-2">
              Below are your outgoing or scheduled campaigns
            </div>
            <div className="text-center text-xs text-gray-400 border-slate-500 border-2 border-dotted pb-4">
              You do not have any outgoing or scheduled campaigns.
              <button className="mt-2 bg-[#5857A1] text-white px-3 py-1 rounded-md text-sm mx-auto hover:bg-[#46448a]">
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
