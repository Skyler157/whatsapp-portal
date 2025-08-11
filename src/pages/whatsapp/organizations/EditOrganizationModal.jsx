import React, { useEffect, useState } from "react";
import CreateTransactionModal from './CreateTransactionModal';

const EditOrganizationModal = ({ organization, onBack, onSave }) => {
  const [formData, setFormData] = useState(organization || {});
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [activeTab, setActiveTab] = useState("User Details");
  const [filteredTeam, setFilteredTeam] = useState([]);


  useEffect(() => {
    if (organization) setFormData(organization);
  }, [organization]);

  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onBack]);

  const handleChange = (field) => (e) =>
    setFormData({ ...formData, [field]: e.target.value });

  const handleSave = () => {
    console.log("Saving updated organization info:", formData);
    onSave(formData);

  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-start justify-center z-50 overflow-y-auto p-6">
        <div className="bg-white rounded-2xl w-full max-w-6xl p-8 mt-10 shadow-lg">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width={50} height={50} viewBox="0 0 24 24">
                  <path fill="currentColor" d="M17 3.722v5.497l2.864.716A1.5 1.5 0 0 1 21 11.39V19a1 1 0 1 1 0 2H3a1 1 0 1 1 0-2v-7.69a1.5 1.5 0 0 1 .83-1.343L7 8.382V6.347a1.5 1.5 0 0 1 .973-1.405l7-2.625A1.5 1.5 0 0 1 17 3.722M15 4.443l-6 2.25V19h6zm2 6.838V19h2v-7.22zm-10-.663l-2 1V19h2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold">{formData.name}</h2>
                <p className="text-sm text-gray-600">
                  Subscription Plan: <strong>{formData.subscriptionPlan}</strong>
                </p>
                <p className="text-sm text-gray-600">
                  Valid Until: <strong>{formData.validUntil}</strong>
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                className="bg-[#5857A1] hover:bg-indigo-600 text-white text-sm px-4 py-2 rounded-md"
                onClick={() => setShowTransactionModal(true)}
              >
                Create Transaction
              </button>

              <button
                className="bg-gray-600 hover:bg-gray-700 text-white text-sm px-5 py-3 rounded-md"
                onClick={onBack}
              >
                Back
              </button>

            </div>
          </div>

          {/* Tabs */}
          <div className="border-b mb-6">
            <nav className="flex space-x-8 text-sm font-medium">
              {["User Details", "Team", "Billing History"].map((tab) => (
                <button
                  key={tab}
                  className={`pb-2 border-b-2 ${activeTab === tab ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"
                    }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Form */}
          <div>
            {activeTab === "User Details" && (
              <form className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold mb-4">Organization Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Name</label>
                      <input
                        type="text"
                        value={formData.name || ""}
                        onChange={handleChange("name")}
                        className="w-full border border-gray-300 rounded-md p-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Subscription Plan</label>
                      <select
                        value={formData.subscriptionPlan || ""}
                        onChange={handleChange("subscriptionPlan")}
                        className="w-full border border-gray-300 rounded-md p-2 text-sm"
                      >
                        <option>Basic</option>
                        <option>Pro</option>
                        <option>Enterprise</option>
                      </select>
                    </div>
                  </div>
                </div>

                <hr />

                <div>
                  <h3 className="text-sm font-semibold mb-4">Address Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Street</label>
                      <input
                        type="text"
                        value={formData.street || ""}
                        onChange={handleChange("street")}
                        className="w-full border border-gray-300 rounded-md p-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">City</label>
                        <input
                          type="text"
                          value={formData.city || ""}
                          onChange={handleChange("city")}
                          className="w-full border border-gray-300 rounded-md p-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">State</label>
                        <input
                          type="text"
                          value={formData.state || ""}
                          onChange={handleChange("state")}
                          className="w-full border border-gray-300 rounded-md p-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Zip Code</label>
                        <input
                          type="text"
                          value={formData.zipCode || ""}
                          onChange={handleChange("zipCode")}
                          className="w-full border border-gray-300 rounded-md p-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Country</label>
                        <input
                          type="text"
                          value={formData.country || ""}
                          onChange={handleChange("country")}
                          className="w-full border border-gray-300 rounded-md p-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            )}

            {activeTab === "User Details" && (
              <div className="flex justify-end mt-8">
                <button
                  onClick={handleSave}
                  className="bg-black text-white px-6 py-2 rounded text-sm hover:bg-gray-900"
                >
                  Save
                </button>
              </div>
            )}


            {activeTab === "Team" && (
              <div className="space-y-6">
                <div className="flex items-center border rounded-md px-3 py-2 w-full max-w-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-gray-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0a7 7 0 1 0-9.9-9.9 7 7 0 0 0 9.9 9.9z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search Users"
                    className="w-full focus:outline-none text-sm"
                  />
                </div>

                <div className="overflow-x-auto rounded-lg border border-gray-200 relative">
                  <table className="min-w-full border-collapse">
                    <thead>
                      <tr className="bg-[#5956A1] text-white text-sm">
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Last Updated</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-gray-800">

                      {(filteredTeam.length > 0 ? filteredTeam : formData.teamMembers)?.map((member, idx) => (
                        <tr key={idx} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{member.name}</td>
                          <td className="py-3 px-4">{member.email}</td>
                          <td className="py-3 px-4">{member.role}</td>
                          <td className="py-3 px-4">
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                              {member.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">{member.lastUpdated}</td>
                          <td className="py-3 px-4 text-right">
                            <button className="text-gray-600 hover:text-gray-800 text-xl">
                              ⋮
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}


            {activeTab === "Billing History" && (
              <div className="space-y-4">
                <div className="flex items-center border rounded-md px-3 py-2 w-full max-w-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-gray-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35m0 0a7 7 0 1 0-9.9-9.9 7 7 0 0 0 9.9 9.9z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search Billing Logs"
                    className="w-full focus:outline-none text-sm"
                  />
                </div>
                <div className="overflow-x-auto rounded-lg">
                  <table className="min-w-full border-collapse">
                    <thead>
                      <tr className="bg-[#5956A1] text-white text-sm">
                        <th className="py-3 px-4 text-left">Date</th>
                        <th className="py-3 px-4 text-left">Organization</th>
                        <th className="py-3 px-4 text-left">Description</th>
                        <th className="py-3 px-4 text-left">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-gray-800">
                      <tr>
                        <td colSpan={4} className="text-center py-20 text-gray-500">
                          No billing records found.
                        </td>
                      </tr>

                    </tbody>
                  </table>
                </div>
              </div>
            )}



          </div>
        </div>
      </div >

      {
        showTransactionModal && (
          <CreateTransactionModal
            organization={formData}
            onClose={() => setShowTransactionModal(false)}
          />
        )
      }
    </>
  );
};

export default EditOrganizationModal;
