import React, { useState } from "react";
import { ArrowUpRight,BookOpenCheck ,Mail} from "lucide-react";
import DashChart from "../../../components/DashChart";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const Dashboard = () => {
  const [startDate, setStartDate] = useState(new Date("2025-01-01")); // Default start date
  const [endDate, setEndDate] = useState(new Date()); // Default end date is today
  return (
    <div>
<div className="flex justify-between items-center ">
  <div>
          <h2 className="text-2xl">Dashboard</h2>
          <p className="text-sm ">  View a summary of total revenue, tickets, users, messages, and other key stats at a glance.
          </p>

  </div>
          <div className="flex gap-4">

            <div>
              <label className="block text-sm font-medium mb-1">Start Date</label>
              <DatePicker
                selected={startDate}
                onChange={(date) => date && setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                className="border p-2 rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">End Date</label>
              <DatePicker
                selected={endDate}
                onChange={(date) => date && setEndDate(date)}
        
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                className="border p-2 rounded"
              />
            </div>
          </div>
        </div>

      <div className="grid grid-cols-4 gap-4 mt-6">
        <div className="bg-green-500 text-white p-2 rounded-lg flex justify-between items-center">
          <div className="text-left">
            <div className="">Total Revenue</div>
            <div className="text-xl font-semibold ">0.05</div>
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
            className="text-[#5956A1] bg-gray-100 p-2 w-12 rounded-full"
          />
        </div>
        <div className="bg-white p-2 rounded-lg flex justify-between items-center">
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
          <button className="bg-[#4036a7] text-white px-3 py-1.5 rounded">Add User</button>
          {/* <img
            src="https://ik.imagekit.io/zdwzhygxj/increase_14618500.png"
            className="text-[#5956A1] bg-gray-200 p-2 w-12 rounded-full"
          /> */}
        </div>
        <div className="bg-white p-2 rounded-lg flex justify-between items-center">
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
          {/* <img
            src="https://ik.imagekit.io/zdwzhygxj/increase_14618500.png"
            className="text-[#5956A1] bg-[#F59E0B] p-2 w-12 rounded-full"
          /> */}
          <BookOpenCheck size={50} className="bg-[#F59E0B] p-2  text-white rounded-full"/>
        </div>
        <div className="bg-white p-2 rounded-lg flex justify-between items-center">
          <div className="text-left">
            <div className="text-gray-800">Total Messages</div>
            <div className="text-xl font-semibold text-gray-600">29835</div>
          </div>
          {/* <img
            src="https://ik.imagekit.io/zdwzhygxj/increase_14618500.png"
            className="text-[#5956A1] bg-gray-200 p-2 w-12 rounded-full"
          /> */}
                  <Mail size={50} className="text-[#5956A1] bg-gray-200  p-3  rounded-full"/>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 ">
        <div className="col-span-2 p-2 bg-white rounded-lg">
          <DashChart />
        </div>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">Recent  Transactions</div>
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
