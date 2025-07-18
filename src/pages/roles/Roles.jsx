import React, { useState, useRef, useEffect } from "react";
import { Search, MoreVertical, InfoIcon } from "lucide-react";

const Roles = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpenId, setMenuOpenId] = useState(null);
  const menuRef = useRef(null);

  // Dummy roles data
  const roles = [
    { id: 1, name: "Sandbox", lastUpdated: "19-Feb-25 10:49" },
    { id: 2, name: "Admin", lastUpdated: "16-Feb-25 11:11" },
    { id: 3, name: "Staff", lastUpdated: "16-Feb-25 11:11" },
  ];

  // Filter roles based on search term
  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleMenuToggle = (id) => {
    setMenuOpenId(menuOpenId === id ? null : id);
  };

  const handleViewEdit = (role) => {
    alert(`View/Edit role: ${role.name}`);
    setMenuOpenId(null);
  };

  const handleDelete = (role) => {
    alert(`Delete role: ${role.name}`);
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
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Admin Roles</h1>
        <button
          className="bg-[#5857A1] text-white px-4 py-2 rounded hover:bg-[#4847a0]"
          onClick={() => navigate("/roles/create")}
        >
          Add Role
        </button>
      </div>
      <div className="flex items-center space-x-2 text-gray-500 text-sm mb-4">
        <InfoIcon className="inline-block w-4 h-4 rounded-full" />
        <span>Manage Roles</span>
      </div>

      {/* Search Input */}
      <div className="relative w-full md:w-1/3 mb-4">
        <input
          type="text"
          placeholder="Search Roles"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 shadow border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5857A1]"
        />
        <Search className="absolute top-2.5 left-3" size={18} />
      </div>

      {/* Roles Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-[#5857A1] text-white text-sm">
            <tr>
              <th className="px-4 py-3 border-gray-400">Name</th>
              <th className="px-4 py-3">Last Updated</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-700">
            {filteredRoles.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center py-4 text-gray-500">
                  No roles found.
                </td>
              </tr>
            ) : (
              filteredRoles.map((role) => (
                <tr key={role.id} className=" border-gray-200">
                  <td className="px-4 py-3 border-gray-300">{role.name}</td>
                  <td className="px-4 py-3 border-gray-300">{role.lastUpdated}</td>
                  <td className="px-4 py-3 relative text-right" ref={menuRef}>
                    <MoreVertical
                      size={18}
                      className="text-gray-500 cursor-pointer inline ml-2"
                      onClick={() => handleMenuToggle(role.id)}
                    />
                    {menuOpenId === role.id && (
                      <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-300 rounded shadow-md z-10">
                        <ul className="py-1">
                          <li>
                            <button
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                              onClick={() => handleViewEdit(role)}
                            >
                              View/Edit
                            </button>
                          </li>
                          <li>
                            <button
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                              onClick={() => handleDelete(role)}
                            >
                              Delete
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

export default Roles;
