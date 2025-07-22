import React, { useState } from 'react';
import CreateOrganizationModal from './CreateOrganizationModal';

const organizationsData = [
  {
    name: 'Escrow Courier Networks Limited',
    owner: 'Lorna Chepkirui',
    ownerEmail: 'lorna@tililtech.com',
    seats: 4,
    plan: 'Pro',
    nextBillingDate: 'Not Set',
    lastUpdated: '05-Jun-25 11:45',
  },
  {
    name: 'Maboneng',
    owner: 'Lorna Chepkirui',
    ownerEmail: 'lorna@tililtech.com',
    seats: 2,
    plan: 'Pro',
    nextBillingDate: 'Not Set',
    lastUpdated: '04-Jun-25 22:45',
  },
  {
    name: 'Ariya Finergy TZ',
    owner: 'Gloria Maruti',
    ownerEmail: 'gloria@ariyafinergy.com',
    seats: 3,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '20-May-25 16:46',
  },
  {
    name: 'Ariya Finergy UG',
    owner: 'Gloria Maruti',
    ownerEmail: 'gloria@ariyafinergy.com',
    seats: 3,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '25-Mar-25 13:56',
  },
  {
    name: 'Ariya Finergy KE',
    owner: 'Lorna Chepkirui',
    ownerEmail: 'lorna@tililtech.com',
    seats: 2,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '25-Mar-25 08:51',
  },
  {
    name: 'Tilil Technologies',
    owner: 'Jacob Petro',
    ownerEmail: 'jacob@tililtech.com',
    seats: 6,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '22-May-25 12:49',
  },
  {
    name: 'Biovision Africa Trust',
    owner: 'Emmanuel Kimulu',
    ownerEmail: 'ekimulu@biovisionafrica.org',
    seats: 3,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '12-Jun-25 09:57',
  },
  {
    name: 'Sanlam Kenya PLC',
    owner: 'Sarah Ngii Maweu',
    ownerEmail: 'smaweu@sanlam.co.ke',
    seats: 1,
    plan: 'Not Set',
    nextBillingDate: 'Not Set',
    lastUpdated: '17-Feb-25 05:54',
  },
  {
    name: 'FAM LIMITED',
    owner: 'Jacob Petro',
    ownerEmail: 'jacob@tililtech.com',
    seats: 6,
    plan: 'Enterprise',
    nextBillingDate: 'Not Set',
    lastUpdated: '16-Feb-25 11:48',
  },
  {
    name: 'Tilil',
    owner: '0',
    ownerEmail: '',
    seats: 'Not Set',
    plan: 'Not Set',
    nextBillingDate: '16-Feb-25 11:40',
    lastUpdated: '',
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

const Organizations = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleOpenModal = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  const filteredOrganizations = organizationsData.filter((org) =>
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
              ></path>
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

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-indigo-700 text-white">
            <tr>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold">Name</th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold">Owner</th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold">Owner Email</th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold">Seats</th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold">Plan</th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold">Next Billing Date</th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold">Last Updated</th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-semibold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filteredOrganizations.map((org, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="whitespace-nowrap px-4 py-3">{org.name}</td>
                <td className="whitespace-nowrap px-4 py-3">{org.owner}</td>
                <td className="whitespace-nowrap px-4 py-3">{org.ownerEmail}</td>
                <td className="whitespace-nowrap px-4 py-3">{org.seats}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  <PlanBadge plan={org.plan} />
                </td>
                <td className="whitespace-nowrap px-4 py-3">{org.nextBillingDate}</td>
                <td className="whitespace-nowrap px-4 py-3">{org.lastUpdated}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 12h.01M12 12h.01M18 12h.01"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showCreateModal && <CreateOrganizationModal onBack={handleCloseModal} />}
    </div>
  );
};

export default Organizations;
