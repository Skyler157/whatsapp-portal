import React, { useState, useRef, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { InfoIcon } from "lucide-react";

const SupportDesk = () => {
  const [tickets, setTickets] = useState([
    {
      id: 1,
      ref: "SUP-000002-250623",
      subject: "Whatsapp Broadcaster Issue",
      priority: "Not Set",
      user: "Gloria Maruri",
      assignedTo: "Not Set",
      status: "Open",
      lastUpdated: "2025-06-27 03:33:16",
    },
    {
      id: 2,
      ref: "SUP-000001-250604",
      subject: "Re: Campaign NOT Launching",
      priority: "Not Set",
      user: "Maboneng Kenya",
      assignedTo: "Lorna Chepkirui",
      status: "Closed",
      lastUpdated: "2025-06-05 08:45:29",
    },
  ]);

  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl">Support Tickets</h1>
        <button className="bg-[#5857A1] text-white px-4 py-2 rounded-md hover:bg-[#4847a0]">
          Create Ticket
        </button>
      </div>

      <div className="flex items-center space-x-2 text-gray-500">
        <InfoIcon className="inline-block w-4 h-4 rounded-full" />
        <span>Manage Organization Accounts</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-[#5857A1] text-white">
            <tr>
              <th className="px-4 py-3">Ref.</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">
                Assigned To
              </th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Last Updated</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-700">
            {tickets.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No support tickets found.
                </td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="border-t border-gray-200 cursor-pointer hover:bg-gray-50"
                >
                  <td className="px-4 py-3 border-gray-300">
                    {ticket.ref}
                  </td>
                  <td className="px-4 py-3 border-gray-300">
                    {ticket.subject}
                  </td>
                  <td className="px-4 py-3 border-gray-300">
                    {ticket.priority}
                  </td>
                  <td className="px-4 py-3 border-gray-300">
                    {ticket.user}
                  </td>
                  <td className="px-4 py-3 border-gray-300">
                    {ticket.assignedTo}
                  </td>
                  <td className="px-4 py-3 border-gray-300">
                    {ticket.status}
                  </td>
                  <td className="px-4 py-3 border-gray-300">
                    {ticket.lastUpdated} <span className="text-gray-400"></span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 cursor-pointer" onClick={() => navigate(`/support-desk/ticket/${ticket.id}`)}>
                    <ChevronRight size={18} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SupportDesk;
