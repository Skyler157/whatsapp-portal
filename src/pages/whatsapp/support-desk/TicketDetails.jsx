import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock ticket data - in real app, fetch by id
  const ticket = {
    id,
    ref: `SUP-00000${id}-250623`,
    subject: "Whatsapp Broadcast Issue",
    description:
      "A broadcast has been sent out this morning and was delivered to our audience seven times, resulting in some recipients blocking our company line and flagging the messages as spam. Kindly investigate this issue as a matter of urgency to prevent further reputational damage and ensure smooth communication going forward.",
    category: "Whatsapp Issue",
    status: "Open",
    priority: "Not Set",
    assignedTo: "Not Set",
    dateCreated: "Jun 23, 2025, 07:33 AM",
  };

  // Mock users list for Assigned To dropdown
  const users = [
    "Gloria Maruri",
    "Lorna Chepkirui",
    "Maboneng Kenya",
    "John Doe",
  ];

  const [status, setStatus] = useState(ticket.status);
  const [selectedPriority, setSelectedPriority] = useState(ticket.priority);
  const [selectedAssignedTo, setSelectedAssignedTo] = useState(ticket.assignedTo);
  const [comment, setComment] = useState("");

  const handleAddComment = () => {
    // For now, just clear comment input
    setComment("");
    alert("Comment added (mock)");
  };

  const handleCloseTicket = () => {
    setStatus("Closed");
  };

  const handleMarkResolved = () => {
    setStatus("Closed");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-lg font-semibold">Ticket Ref: {ticket.ref}</h2>
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          &larr; Back
        </button>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div className="border p-4 rounded-md bg-white border-gray-200">
            <h3 className="font-semibold mb-8">Subject: {ticket.subject}</h3>
            <p className="mt-2 p-4 bg-gray-100 rounded- border-dotted border-gray-300 border">
              {ticket.description}
            </p>
          </div>
          <div className="border p-4 rounded-md bg-white border-gray-200">
            <label htmlFor="comment" className="block font-semibold mb-1">
              Comment
            </label>
            <textarea
              id="comment"
              rows="4"
              className="w-full border border-gray-300 rounded p-2"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button
              onClick={handleAddComment}
              className="mt-2 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900"
            >
              Add Comment
            </button>
          </div>
        </div>
        <div className="space-y-4 p-5 rounded-md bg-white shadow-2xl">
          <div>
            <p className="bg-gray-100 p-1 my-2 rounded">
              <strong>Category:</strong> {ticket.category}
            </p>
            <p className="bg-gray-100 p-1 my-2 rounded">
              <strong>Status:</strong> {status}
            </p>
            <p className="bg-gray-100 p-1 my-2 rounded">
              <strong>Priority:</strong>{" "}
              {status === "Open" ? (
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="border border-gray-300 rounded px-2 py-0.5 text-sm w-full max-w-xs"
                >
                  <option value="Not Set">Not Set</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              ) : (
                <span>{selectedPriority}</span>
              )}
            </p>
            <p className="bg-gray-100 p-1 my-2 rounded">
              <strong>Assigned To:</strong>{" "}
              {status === "Open" ? (
                <select
                  value={selectedAssignedTo}
                  onChange={(e) => setSelectedAssignedTo(e.target.value)}
                  className="border border-gray-300 rounded px-2 py-0.5 text-sm w-full max-w-xs"
                >
                  <option value="Not Set">Not Set</option>
                  {users.map((user) => (
                    <option key={user} value={user}>
                      {user}
                    </option>
                  ))}
                </select>
              ) : (
                <span>{selectedAssignedTo}</span>
              )}
            </p>
            <p className="bg-gray-100 p-1 my-2 rounded">
              <strong>Date Created:</strong> {ticket.dateCreated}
            </p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleCloseTicket}
              className="flex-1 bg-gray-800 text-white py-1 rounded hover:bg-gray-900"
              disabled={status === "Closed"}
            >
              Close Ticket
            </button>
            <button
              onClick={handleMarkResolved}
              className="flex-1 bg-gray-800 text-white py-1 rounded hover:bg-gray-900"
              disabled={status === "Closed"}
            >
              Mark as Resolved
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
