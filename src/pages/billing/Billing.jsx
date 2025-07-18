import React, { useState, useRef, useEffect } from "react";
import { Search, MoreVertical, InfoIcon } from "lucide-react";

const Billing = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpenId, setMenuOpenId] = useState(null);
  const menuRef = useRef(null);

  // Dummy billing logs data
  const billingLogs = [
    {
      id: 1,
      date: "2024-06-01",
      organization: "Acme Corp",
      description: "Subscription payment",
      amount: "100",
    },
    {
      id: 2,
      date: "2024-06-05",
      organization: "Beta LLC",
      description: "Subscription payment",
      amount: "50",
    },
    {
      id: 3,
      date: "2024-06-10",
      organization: "Gamma Inc",
      description: "Subscription payment",
      amount: "200",
    },
  ];

  // Handle Kenyan Shilling (KES) formatting
  const formatKES = (amount) => {
    return `Kshs. ${amount.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  };

  // Filter billing logs based on search term
  const filteredLogs = billingLogs.filter(
    (log) =>
      log.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.date.includes(searchTerm)
  );

  const handleMenuToggle = (id) => {
    setMenuOpenId(menuOpenId === id ? null : id);
  };

  const handleView = (log) => {
    alert(`View billing log for ${log.organization} on ${log.date}`);
    setMenuOpenId(null);
  };

  const handleApprove = (log) => {
    alert(`Approved billing log for ${log.organization} on ${log.date}`);
    setMenuOpenId(null);
  };

  const handleDecline = (log) => {
    alert(`Declined billing log for ${log.organization} on ${log.date}`);
    setMenuOpenId(null);
  };

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpenId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="px-6 py-10 max-w-7xl mx-auto space-y-4">
      <h1 className="text-xl">Billing Logs</h1>
      <div className="flex items-center space-x-2 text-gray-500 text-sm">
        <InfoIcon className="inline-block w-4 h-4 border-gray-400 rounded-full" />
        <span>View & Approve or Decline Subscription Payments</span>
      </div>

      {/* Search Input */}
      <div className="relative w-full md:w-1/3 mb-4">
        <input
          type="text"
          placeholder="search billing logs"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 shadow border-gray-300 rounded-md"
        />
        <Search className="absolute top-2.5 left-3" size={18} />
      </div>

      {/* Billing Logs Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#5857A1] text-white">
            <tr>
              <th className="px-4 py-3 border-gray-400">Date</th>
              <th className="px-4 py-3 border-gray-400">Organization</th>
              <th className="px-4 py-3 border-gray-400">Description</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-700">
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No billing logs found.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr key={log.id} className="border-t border-gray-200">
                  <td className="px-4 py-3 border-gray-300">{log.date}</td>
                  <td className="px-4 py-3 border-gray-300">
                    {log.organization}
                  </td>
                  <td className="px-4 py-3 border-gray-300">
                    {log.description}
                  </td>
                  <td className="px-4 py-3 relative" ref={menuRef}>
                    {" "}
                    {formatKES(log.amount)}{" "}
                  </td>
                  <td className="px-4 py-3 relative">
                    <MoreVertical
                      size={18}
                      className="text-gray-500 cursor-pointer inline ml-2"
                      onClick={() => handleMenuToggle(log.id)}
                    />
                    {menuOpenId === log.id && (
                      <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-300 rounded shadow-md z-10">
                        <ul className="py-1">
                          <li>
                            <button
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                              onClick={() => handleView(log)}
                            >
                              View
                            </button>
                          </li>
                          <li>
                            <button
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-green-600"
                              onClick={() => handleApprove(log)}
                            >
                              Approve
                            </button>
                          </li>
                          <li>
                            <button
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                              onClick={() => handleDecline(log)}
                            >
                              Decline
                            </button>
                          </li>
                        </ul>
                      </div>
                    )}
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

export default Billing;
