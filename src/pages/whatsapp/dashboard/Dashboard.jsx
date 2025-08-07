import React from "react";
import { ArrowUpRight } from "lucide-react";
import DashChart from "../../../components/DashChart";


const Dashboard = () => {
  return (
    <div className="">
      <div className="flex space-x-4 mt-4">
        <button className="bg-blue-950 text-white px-4 py-2 rounded-lg">
          Add Organization
        </button>
        <button className="bg-blue-950 text-white px-4 py-2 rounded-lg">
          Add User
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6">
        <div className="bg-white p-1 rounded-xl flex justify-between items-center">
          <div className="text-left">
            <div className="text-gray-800">Total Revenue</div>
            <div className="text-xl font-semibold text-gray-800">0.05</div>
            <div className="mt-2 underline cursor-pointer flex items-center space-x-1">
              <span>View All</span>
              <ArrowUpRight
                size={15}
                className="hover:translate-x-1 transition-transform duration-500"
              />
            </div>
          </div>
          <img
            src="https://ik.imagekit.io/zdwzhygxj/increase_14618500.png"
            className="text-[#5956A1] bg-gray-200 p-1 w-12 rounded-full"
          />
        </div>
        <div className="bg-white p-1 rounded-xl flex justify-between items-center">
          <div className="text-left">
            <div className="text-gray-800">Active Users</div>
            <div className="text-xl font-semibold text-gray-800">15</div>
            <div className="mt-2 underline cursor-pointer flex items-center space-x-1">
              <span>View All</span>
              <ArrowUpRight
                size={15}
                className="hover:translate-x-1 transition-transform duration-500"
              />
            </div>
          </div>
          <img
            src="https://ik.imagekit.io/zdwzhygxj/increase_14618500.png"
            className="text-[#5956A1] bg-gray-200 p-1 w-12 rounded-full"
          />
        </div>
        <div className="bg-white p-1 rounded-xl flex justify-between items-center">
          <div className="text-left">
            <div className="text-gray-800">Open Tickets</div>
            <div className="text-xl font-semibold text-gray-800">2</div>
            <div className="mt-2 underline cursor-pointer flex items-center space-x-1">
              <span>View All</span>
              <ArrowUpRight
                size={15}
                className="hover:translate-x-1 transition-transform duration-500"
              />
            </div>
          </div>
          <img
            src="https://ik.imagekit.io/zdwzhygxj/increase_14618500.png"
            className="text-[#5956A1] bg-gray-200 p-1 w-12 rounded-full"
          />
        </div>
        <div className="bg-white p-1 rounded-xl flex justify-between items-center">
          <div className="text-left">
            <div className="text-gray-800">Total Messages</div>
            <div className="text-xl font-semibold text-gray-600">29835</div>
          </div>
          <img
            src="https://ik.imagekit.io/zdwzhygxj/increase_14618500.png"
            className="text-[#5956A1] bg-gray-200 p-1 w-12 rounded-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 ">
        <div className="col-span-2 p-1 bg-white rounded-xl">
          <DashChart />
        </div>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">Recent Transactions</div>
                <div className=" text-gray-800">
                  Below are your most recent transactions
                </div>
                <div className="mt-2 underline cursor-pointer flex items-center space-x-1">
                  {/* View {stat.label} */}
                  <span>View All</span>
                  <ArrowUpRight
                    size={13}
                    className="hover:translate-x-1  duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
