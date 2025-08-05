import React, { useState } from "react";
import { AlertTriangle } from "lucide-react";

const CreateTransactionModal = ({ organization, onClose }) => {
  const [transactionType, setTransactionType] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    const transactionData = {
      organizationId: organization.id,
      type: transactionType,
      amount,
      description,
    };

    console.log("Transaction saved:", transactionData);
    onClose(); // Close after saving
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Create Transaction</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Transaction Type
          </label>
          <select
            value={transactionType}
            onChange={(e) => setTransactionType(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-200"
          >
            <option value="">Select option</option>
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
            <option value="subscription">Payment</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-200"
          />
        </div>

        <div className="flex items-center space-x-2 bg-red-700 text-white text-sm px-3 py-2 rounded-md">
          <AlertTriangle className="w-5 h-5" />
          <span>You can’t undo this transaction once you save it</span>
        </div>

        <div className="flex justify-end space-x-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md text-sm bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-md text-sm bg-indigo-900 text-white hover:bg-indigo-800"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTransactionModal;
