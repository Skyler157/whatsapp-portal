import React, { useState } from "react";
import { InfoIcon } from "lucide-react";

const Team = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const users = [
    {
      name: "Benjamin Mkapa",
      email: "benjamin.mkapa@tililtech.com",
      role: "Admin",
      status: "Active",
      lastUpdated: "09-Jun-25 12:30",
    },
    {
      name: "Allister Mugaisi",
      email: "allister.mugaisi@tililtech.com",
      role: "Admin",
      status: "Active",
      lastUpdated: "14-Jul-25 16:00",
    },
    {
      name: "Caroline Nduku",
      email: "caroline@tililtech.com",
      role: "Admin",
      status: "Active",
      lastUpdated: "16-Feb-25 11:40",
    },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl">Teams</h1>
        <button className="bg-[#5857A1] text-white px-4 py-2 rounded hover:bg-[#4847a0]">
          Add User
        </button>
      </div>

      <div className="flex items-center space-x-2 text-gray-500 text-sm">
        <InfoIcon className="inline-block w-4 h-4 border-gray-400 rounded-full" />
        <span>Manage Admin Accounts</span>
      </div>
      
      <input
        type="text"
        placeholder="Search Users"
        className="mb-4 w-full max-w-sm px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#5857A1]"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-[#5857A1] text-white text-sm">
            <tr>
              <th className="px-4 py-3 border-gray-400">Name</th>
              <th className="px-4 py-3 border-gray-400">Email</th>
              <th className="px-4 py-3 border-gray-400">Role</th>
              <th className="px-4 py-3 border-gray-400">Status</th>
              <th className="px-4 py-3">Last Updated</th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-700">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user, index) => (
                <tr key={index} className="cursor-pointer hover:bg-gray-50">
                  <td className="px-4 py-3 border-gray-300">{user.name}</td>
                  <td className="px-4 py-3 border-gray-300">{user.email}</td>
                  <td className="px-4 py-3 border-gray-300">{user.role}</td>
                  <td className="px-4 py-3 border-gray-300">
                    <span className="bg-blue-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{user.lastUpdated}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Team;
