import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateRole = () => {
  const navigate = useNavigate();

  const [roleName, setRoleName] = useState("");
  const [permissions, setPermissions] = useState({
    customers: { view: false, create: false, edit: false, delete: false },
    organizations: { view: false, create: false, edit: false, delete: false },
    billing: { view: false },
    support: { view: false, create: false, assign: false },
    team: { view: false, create: false, edit: false, delete: false },
    roles: { view: false, create: false, edit: false, delete: false },
    subscriptionPlans: { view: false, create: false, edit: false, delete: false },
    settings: {
      general: false,
      timezone: false,
      broadcastDriver: false,
      paymentGateways: false,
      smtp: false,
      emailTemplates: false,
      billing: false,
      taxRates: false,
      coupons: false,
      frontend: false,
    },
  });

  const handleCheckboxChange = (section, permission) => {
    setPermissions((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [permission]: !prev[section][permission],
      },
    }));
  };

  const handleSave = () => {
    // For now, just alert the data
    alert(`Role "${roleName}" created with permissions: ${JSON.stringify(permissions)}`);
    // Navigate back to roles page
    navigate("/roles");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Create Role</h1>
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Back
        </button>
      </div>
      <p className="text-gray-600 text-sm mb-4">Create roles for administrative users</p>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <label className="block mb-2 font-semibold" htmlFor="roleName">
            Name
          </label>
          <input
            id="roleName"
            type="text"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 mb-6"
          />
        </div>
        <div className="col-span-3 md:col-span-1 space-y-4">
          <div>
            <p className="font-semibold mb-2">Permissions</p>
            <p className="text-sm text-gray-600 mb-4">Choose the appropriate permissions for this role</p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              {/* Customers */}
              <div>
                <p className="font-semibold mb-1">Customers</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.customers.view}
                    onChange={() => handleCheckboxChange("customers", "view")}
                  />
                  <span>View</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.customers.create}
                    onChange={() => handleCheckboxChange("customers", "create")}
                  />
                  <span>Create</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.customers.edit}
                    onChange={() => handleCheckboxChange("customers", "edit")}
                  />
                  <span>Edit</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.customers.delete}
                    onChange={() => handleCheckboxChange("customers", "delete")}
                  />
                  <span>Delete</span>
                </label>
              </div>
              {/* Organizations */}
              <div>
                <p className="font-semibold mb-1">Organizations</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.organizations.view}
                    onChange={() => handleCheckboxChange("organizations", "view")}
                  />
                  <span>View</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.organizations.create}
                    onChange={() => handleCheckboxChange("organizations", "create")}
                  />
                  <span>Create</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.organizations.edit}
                    onChange={() => handleCheckboxChange("organizations", "edit")}
                  />
                  <span>Edit</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.organizations.delete}
                    onChange={() => handleCheckboxChange("organizations", "delete")}
                  />
                  <span>Delete</span>
                </label>
              </div>
              {/* Billing */}
              <div>
                <p className="font-semibold mb-1">Billing</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.billing.view}
                    onChange={() => handleCheckboxChange("billing", "view")}
                  />
                  <span>View</span>
                </label>
              </div>
              {/* Support */}
              <div>
                <p className="font-semibold mb-1">Support</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.support.view}
                    onChange={() => handleCheckboxChange("support", "view")}
                  />
                  <span>View</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.support.create}
                    onChange={() => handleCheckboxChange("support", "create")}
                  />
                  <span>Create</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.support.assign}
                    onChange={() => handleCheckboxChange("support", "assign")}
                  />
                  <span>Assign</span>
                </label>
              </div>
              {/* Team */}
              <div>
                <p className="font-semibold mb-1">Team</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.team.view}
                    onChange={() => handleCheckboxChange("team", "view")}
                  />
                  <span>View</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.team.create}
                    onChange={() => handleCheckboxChange("team", "create")}
                  />
                  <span>Create</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.team.edit}
                    onChange={() => handleCheckboxChange("team", "edit")}
                  />
                  <span>Edit</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.team.delete}
                    onChange={() => handleCheckboxChange("team", "delete")}
                  />
                  <span>Delete</span>
                </label>
              </div>
              {/* Roles */}
              <div>
                <p className="font-semibold mb-1">Roles</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.roles.view}
                    onChange={() => handleCheckboxChange("roles", "view")}
                  />
                  <span>View</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.roles.create}
                    onChange={() => handleCheckboxChange("roles", "create")}
                  />
                  <span>Create</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.roles.edit}
                    onChange={() => handleCheckboxChange("roles", "edit")}
                  />
                  <span>Edit</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.roles.delete}
                    onChange={() => handleCheckboxChange("roles", "delete")}
                  />
                  <span>Delete</span>
                </label>
              </div>
              {/* Subscription Plans */}
              <div>
                <p className="font-semibold mb-1">Subscription Plans</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.subscriptionPlans.view}
                    onChange={() => handleCheckboxChange("subscriptionPlans", "view")}
                  />
                  <span>View</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.subscriptionPlans.create}
                    onChange={() => handleCheckboxChange("subscriptionPlans", "create")}
                  />
                  <span>Create</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.subscriptionPlans.edit}
                    onChange={() => handleCheckboxChange("subscriptionPlans", "edit")}
                  />
                  <span>Edit</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.subscriptionPlans.delete}
                    onChange={() => handleCheckboxChange("subscriptionPlans", "delete")}
                  />
                  <span>Delete</span>
                </label>
              </div>
              {/* Settings */}
              <div>
                <p className="font-semibold mb-1">Settings</p>
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={permissions.settings.general}
                    onChange={() => handleCheckboxChange("settings", "general")}
                  />
                  <span>General</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.timezone}
                    onChange={() => handleCheckboxChange("settings", "timezone")}
                  />
                  <span>Timezone</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.broadcastDriver}
                    onChange={() => handleCheckboxChange("settings", "broadcastDriver")}
                  />
                  <span>Broadcast Driver</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.paymentGateways}
                    onChange={() => handleCheckboxChange("settings", "paymentGateways")}
                  />
                  <span>Payment Gateways</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.smtp}
                    onChange={() => handleCheckboxChange("settings", "smtp")}
                  />
                  <span>SMTP</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.emailTemplates}
                    onChange={() => handleCheckboxChange("settings", "emailTemplates")}
                  />
                  <span>Email Templates</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.billing}
                    onChange={() => handleCheckboxChange("settings", "billing")}
                  />
                  <span>Billing</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.taxRates}
                    onChange={() => handleCheckboxChange("settings", "taxRates")}
                  />
                  <span>Tax Rates</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.coupons}
                    onChange={() => handleCheckboxChange("settings", "coupons")}
                  />
                  <span>Coupons</span>
                </label>
                <label className="inline-flex items-center space-x-2 ml-4">
                  <input
                    type="checkbox"
                    checked={permissions.settings.frontend}
                    onChange={() => handleCheckboxChange("settings", "frontend")}
                  />
                  <span>Frontend</span>
                </label>
              </div>
            </div>
          </div>
          <div>
            <button
              onClick={handleSave}
              className="bg-black text-white px-6 py-2 rounded float-right"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRole;
