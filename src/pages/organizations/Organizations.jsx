
import React, { useState, useEffect, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Search, MoreVertical, InfoIcon } from "lucide-react";

const Organization = () => {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [newOrg, setNewOrg] = useState({
    name: "",
    owner: "",
    email: "",
    seats: "",
    plan: "",
    billingDate: "",
    updated: "",
  });

  const menuRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    // Dummy data for organizations
    const dummyData = [
      {
        id: 1,
        name: "Acme Corp",
        owner: "John Doe",
        email: "john.doe@acme.com",
        seats: 10,
        plan: "Premium",
        billingDate: "2024-07-01",
        updated: "2024-06-15",
      },
      {
        id: 2,
        name: "Beta LLC",
        owner: "Jane Smith",
        email: "jane.smith@beta.com",
        seats: 5,
        plan: "Standard",
        billingDate: "2024-07-10",
        updated: "2024-06-10",
      },
      {
        id: 3,
        name: "Gamma Inc",
        owner: "Alice Johnson",
        email: "alice.johnson@gamma.com",
        seats: 20,
        plan: "Enterprise",
        billingDate: "2024-07-05",
        updated: "2024-06-12",
      },
    ];
    setOrganizations(dummyData);
    setLoading(false);
  }, []);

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

  const handleMenuToggle = (id) => {
    setMenuOpenId(menuOpenId === id ? null : id);
  };

  const handleViewEdit = (organization) => {
    toast.info(`View/Edit organization: ${organization.name}`);
    setMenuOpenId(null);
  };

  const handleDelete = (organization) => {
    if (
      window.confirm(`Are you sure you want to delete ${organization.name}?`)
    ) {
      setOrganizations((prev) =>
        prev.filter((org) => org.id !== organization.id)
      );
      toast.success(`Deleted organization: ${organization.name}`);
    }
    setMenuOpenId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewOrg((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddOrganization = () => {
    if (!newOrg.name || !newOrg.owner || !newOrg.email) {
      toast.error("Please fill in required fields: Name, Owner, Email");
      return;
    }
    const newOrganization = {
      ...newOrg,
      id: Date.now(),
      seats: Number(newOrg.seats) || 0,
      updated: new Date().toISOString().split("T")[0],
    };
    setOrganizations((prev) => [...prev, newOrganization]);
    setModalOpen(false);
    setNewOrg({
      name: "",
      owner: "",
      email: "",
      seats: "",
      plan: "",
      billingDate: "",
      updated: "",
    });
    toast.success("Organization added successfully");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <ToastContainer />
      {/* Header + Button */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl">Organizations</h1>
        <button
          className="bg-[#5857A1] text-white px-4 py-2 rounded-md hover:bg-[#4847a0]"
          onClick={() => setModalOpen(true)}
        >
          Add Organization
        </button>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
            >
              &#x2715;
            </button>
            <h2 className="text-xl font-semibold mb-4">Create Organization</h2>
            <p className="text-gray-600 text-sm mb-6">Create Organization</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAddOrganization();
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={newOrg.name}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="plan">
                    Subscription Plan
                  </label>
                  <select
                    id="plan"
                    name="plan"
                    value={newOrg.plan}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  >
                    <option value="">Select option</option>
                    <option value="Premium">Premium</option>
                    <option value="Standard">Standard</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 font-semibold" htmlFor="owner">
                  Owner
                </label>
                <input
                  id="owner"
                  name="owner"
                  type="text"
                  value={newOrg.owner}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-semibold" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={newOrg.email}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="seats">
                    Seats
                  </label>
                  <input
                    id="seats"
                    name="seats"
                    type="number"
                    min="0"
                    value={newOrg.seats}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label
                    className="block mb-1 font-semibold"
                    htmlFor="billingDate"
                  >
                    Next Billing Date
                  </label>
                  <input
                    id="billingDate"
                    name="billingDate"
                    type="date"
                    value={newOrg.billingDate}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-[#5857A1] text-white px-6 py-2 rounded hover:bg-[#4847a0]"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage organization Accounts */}
      <div className="flex items-center space-x-2 text-gray-500 text-sm">
        <InfoIcon className="inline-block w-4 h-4 border-gray-400 rounded-full" />
        <span>Manage Organization Accounts</span>
      </div>

      {/* Search Input */}
      <div className="relative w-full md:w-1/3">
        <input
          type="text"
          placeholder="Search organizations"
          className="w-full pl-10 pr-4 py-2 shadow border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5857A1]"
        />
        <Search className="absolute top-2.5 left-3 text-gray-400" size={18} />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#5857A1] text-white text-sm">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Owner</th>
              <th className="px-4 py-3">Owner Email</th>
              <th className="px-4 py-3">Seats</th>
              <th className="px-4 py-3">Plan</th>
              <th className="px-4 py-3">Next Billing Date</th>
              <th className="px-4 py-3">Last Updated</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <>
            {loading ? (
              <tbody>
                <tr>
                  <td colSpan="8">
                    <Skeleton count={10} height={40} />
                  </td>
                </tr>
              </tbody>
            ) : organizations.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan="8" className="text-center py-4 text-gray-500">
                    Table empty
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody className="bg-white text-gray-700">
                {organizations.map((organization) => (
                  <tr
                    key={organization.id || organization.name}
                    className="border-t border-gray-200"
                  >
                    <td className="px-4 py-3">{organization.name}</td>
                    <td className="px-4 py-3">{organization.owner}</td>
                    <td className="px-4 py-3">{organization.email}</td>
                    <td className="px-4 py-3">{organization.seats}</td>
                    <td className="px-4 py-3">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs rounded">
                        {organization.plan}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs rounded">
                        {organization.billingDate}
                      </span>
                    </td>
                    <td className="px-4 py-3">{organization.updated}</td>
                    <td className="px-4 py-3 relative" ref={menuRef}>
                      <MoreVertical
                        size={18}
                        className="text-gray-500 cursor-pointer"
                        onClick={() =>
                          handleMenuToggle(organization.id || organization.name)
                        }
                      />
                      {menuOpenId ===
                        (organization.id || organization.name) && (
                        <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-300 rounded shadow-md z-10">
                          <ul className="py-1">
                            <li>
                              <button
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                onClick={() => handleViewEdit(organization)}
                              >
                                View/Edit
                              </button>
                            </li>
                            <li>
                              <button
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                                onClick={() => handleDelete(organization)}
                              >
                                Delete
                              </button>
                            </li>
                          </ul>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </>
        </table>
      </div>
    </div>
  );
};

export default Organization;
