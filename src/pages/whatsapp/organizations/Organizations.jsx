import React, { useState } from "react";
import CreateOrganizationModal from './CreateOrganizationModal';
import EditOrganizationModal from './EditOrganizationModal';
import ConfirmDeleteModal from './DeleteModal';



const organizationsData = [
  {
    id: 1,
    name: 'Escrow Courier Networks Limited',
    owner: 'Lorna Chepkirui',
    ownerEmail: 'lorna@tililtech.com',
    seats: 4,
    plan: 'Pro',
    nextBillingDate: 'Not Set',
    lastUpdated: '05-Jun-25 11:45',
  },
  {
    id: 2,
    name: 'Maboneng',
    owner: 'Lorna Chepkirui',
    ownerEmail: 'lorna@tililtech.com',
    seats: 2,
    plan: 'Pro',
    nextBillingDate: 'Not Set',
    lastUpdated: '04-Jun-25 22:45',
  },
  {
    id: 3,
    name: 'Ariya Finergy TZ',
    owner: 'Gloria Maruti',
    ownerEmail: 'gloria@ariyafinergy.com',
    seats: 3,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '20-May-25 16:46',
  },
  {
    id: 4,
    name: 'Ariya Finergy UG',
    owner: 'Gloria Maruti',
    ownerEmail: 'gloria@ariyafinergy.com',
    seats: 3,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '25-Mar-25 13:56',
  },
  {
    id: 5,
    name: 'Ariya Finergy KE',
    owner: 'Lorna Chepkirui',
    ownerEmail: 'lorna@tililtech.com',
    seats: 2,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '25-Mar-25 08:51',
  },
  {
    id: 6,
    name: 'Tilil Technologies',
    owner: 'Jacob Petro',
    ownerEmail: 'jacob@tililtech.com',
    seats: 6,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '22-May-25 12:49',
  },
  {
    id: 7,
    name: 'Biovision Africa Trust',
    owner: 'Emmanuel Kimulu',
    ownerEmail: 'ekimulu@biovisionafrica.org',
    seats: 3,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '12-Jun-25 09:57',
  },
  {
    id: 8,
    name: 'Sanlam Kenya PLC',
    owner: 'Sarah Ngii Maweu',
    ownerEmail: 'smaweu@sanlam.co.ke',
    seats: 1,
    plan: 'Not Set',
    nextBillingDate: 'Not Set',
    lastUpdated: '17-Feb-25 05:54',
  },
  {
    id: 9,
    name: 'FAM LIMITED',
    owner: 'Jacob Petro',
    ownerEmail: 'jacob@tililtech.com',
    seats: 6,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '16-Feb-25 11:48',
  },
];



const PlanBadge = ({ plan }) => {
  const baseClasses = 'text-xs px-2 py-1 rounded';
  const planColors = {
    Pro: 'bg-blue-200 text-blue-800',
    Enterprise: 'bg-indigo-200 text-indigo-800',
    'Not Set': 'bg-gray-200 text-gray-600',
  };
  return (
    <span className={`${baseClasses} ${planColors[plan] || planColors['Not Set']}`}>
      {plan}
    </span>
  );
};

const DropdownMenu = ({ onEdit, onDelete }) => (
  <div
    className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow-lg z-50"
    onClick={(e) => e.stopPropagation()}
  >
    <button onClick={onEdit} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-100">
      View / Edit
    </button>
    <button onClick={onDelete} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
      Delete
    </button>
  </div>
);

const Organizations = () => {
  const [organizations, setOrganizations] = useState(organizationsData);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);


  const createOrganization = (newOrg) => {
  const id = Date.now(); 
  const newOrganization = {
    ...newOrg,
    id,
    lastUpdated: new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }),
    nextBillingDate: 'Not Set',
    seats: 1, 
    owner: `${newOrg.firstName} ${newOrg.lastName}`,
    ownerEmail: newOrg.email,
  };

  setOrganizations((prev) => [...prev, newOrganization]);
};

  const handleOpenModal = () => setShowCreateModal(true);
  const handleCloseModal = () => setShowCreateModal(false);


  const [editingOrg, setEditingOrg] = useState(null);

  const handleEdit = (org) => {
    setEditingOrg(org);
    setDropdownOpen(null);
  };

  const handleDelete = (id) => {
    setConfirmDeleteId(id);
    setDropdownOpen(null);
  };

  const confirmDelete = () => {
    alert(`Deleting organization ID: ${confirmDeleteId}`);
    setConfirmDeleteId(null);
  };

  const cancelDelete = () => setConfirmDeleteId(null);


  const toggleDropdown = (id) => {
    setDropdownOpen(dropdownOpen === id ? null : id);
  };

  const filteredOrganizations = organizations.filter((org) =>
    org.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Organizations</h1>
          <p className="text-gray-600 flex items-center mt-1 text-sm">
            <svg
              className="w-4 h-4 mr-2 text-gray-400"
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
              />
            </svg>
            Manage Organization Accounts
          </p>
        </div>
        <button
          onClick={handleOpenModal}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Add Organization
        </button>
      </div>

      <input
        type="text"
        placeholder="Search organizations"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-4 w-full max-w-sm rounded border border-gray-300 px-4 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <div className="overflow-x-auto rounded-lg border border-gray-200 relative">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-[#5857A1] text-white text-sm">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Owner</th>
              <th className="px-4 py-3 text-left font-semibold">Owner Email</th>
              <th className="px-4 py-3 text-left font-semibold">Seats</th>
              <th className="px-4 py-3 text-left font-semibold">Plan</th>
              <th className="px-4 py-3 text-left font-semibold">Next Billing Date</th>
              <th className="px-4 py-3 text-left font-semibold">Last Updated</th>
              <th className="px-4 py-3 text-left font-semibold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filteredOrganizations.map((org) => (
              <tr key={org.id} className="hover:bg-gray-50 relative">
                <td className="px-4 py-3">{org.name}</td>
                <td className="px-4 py-3">{org.owner}</td>
                <td className="px-4 py-3">{org.ownerEmail}</td>
                <td className="px-4 py-3">{org.seats}</td>
                <td className="px-4 py-3">
                  <PlanBadge plan={org.plan} />
                </td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded">
                    Not Set
                  </span>
                </td>
                <td className="px-4 py-3">{org.lastUpdated}</td>
                <td className="px-4 py-3 relative">
                  <button
                    onClick={() => toggleDropdown(org.id)}
                    className="hover:text-black text-gray-700 p-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12h.01M12 12h.01M18 12h.01" />
                    </svg>
                  </button>


                  {dropdownOpen === org.id && (
                    <DropdownMenu
                      onEdit={() => handleEdit(org)}
                      onDelete={() => handleDelete(org.id)}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showCreateModal && (
        <CreateOrganizationModal
          onBack={() => setShowCreateModal(false)}
          onSave={createOrganization}
        />
      )}


      {editingOrg && (
        <EditOrganizationModal
          organization={editingOrg}
          onBack={() => setEditingOrg(null)}
          onSave={(updatedOrg) => {
            setOrganizations(orgs =>
              orgs.map(org => org.id === updatedOrg.id ? updatedOrg : org)
            );
            setEditingOrg(null);
          }}
        />
      )}


      <ConfirmDeleteModal
        isOpen={confirmDeleteId !== null}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
      />

    </div>
  );
};

export default Organizations;
