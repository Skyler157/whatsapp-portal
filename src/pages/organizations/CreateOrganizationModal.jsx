import React, { useState } from "react";

const CreateOrganizationModal = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState("addUser");
  const [formData, setFormData] = useState({
    name: "",
    plan: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="bg-white p-8 rounded shadow-md max-w-4xl mx-auto mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Create Organization</h2>
        <button
          onClick={onBack}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Back
        </button>
      </div>
      <div className="flex items-center mb-6 text-gray-600">
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"
          ></path>
        </svg>
        <span>Create Organization</span>
      </div>
      <form onSubmit={handleSubmit}>
        {/* Organization Details */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Organization Details
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter organization name"
              />
            </div>
            <div>
              <label
                htmlFor="plan"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                Subscription Plan
              </label>
              <select
                id="plan"
                name="plan"
                value={formData.plan}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select option</option>
                <option value="basic">Basic</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
          </div>
          <hr className="my-6 border-gray-200" />
        </div>

        {/* User Details */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-1">
            User Details
          </h3>
          <p className="text-xs text-gray-400 mb-3">
            Enter the details of the main administrative user of this
            organization
          </p>
          <div className="inline-flex border border-gray-900 rounded overflow-hidden mb-4">
            <button
              type="button"
              onClick={() => handleTabClick("addUser")}
              className={`px-6 py-2 text-sm font-semibold ${
                activeTab === "addUser"
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-900"
              }`}
            >
              Add User
            </button>
            <button
              type="button"
              onClick={() => handleTabClick("selectUser")}
              className={`px-6 py-2 text-sm font-semibold border-l border-gray-900 rounded-r ${
                activeTab === "selectUser"
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-900"
              }`}
            >
              Select Existing User
            </button>
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter email address"
            />
          </div>
          <hr className="my-6 border-gray-200" />
        </div>

        {/* Address Details */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Address Details
          </h3>
          <div className="mb-4">
            <label
              htmlFor="street"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Street
            </label>
            <input
              type="text"
              id="street"
              name="street"
              value={formData.street}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter street address"
            />
          </div>
          <div className="grid grid-cols-2 gap-6 mb-4">
            <div>
              <label
                htmlFor="city"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter city"
              />
            </div>
            <div>
              <label
                htmlFor="state"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                State
              </label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter state"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="zipCode"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                Zip Code
              </label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter zip code"
              />
            </div>
            <div>
              <label
                htmlFor="country"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                Country
              </label>
              <input
                type="text"
                id="country"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter country"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-black text-white px-6 py-2 rounded text-sm hover:bg-gray-900"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateOrganizationModal;
