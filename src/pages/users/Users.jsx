import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Search, MoreVertical, InfoIcon } from "lucide-react";
import { CiUser } from "react-icons/ci";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const menuRef = useRef(null);

  useEffect(() => {
    // Dummy data for users
    const dummyUsers = [
      {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        status: "active",
        lastLogin: "2024-06-01 10:00 AM",
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane.smith@example.com",
        status: "inactive",
        lastLogin: "2024-05-30 02:15 PM",
      },
      {
        id: 3,
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
        status: "active",
        lastLogin: "2024-06-02 09:45 AM",
      },
    ];
    setUsers(dummyUsers);
    setLoading(false);
    /*
    setLoading(true);
    axios
      .get("https://123.456.789.111:444/users") // Update to your actual user endpoint
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        toast.error(`Error fetching users: ${error.message}`);
      });
    */
  }, []);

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

  const handleViewEdit = (user) => {
    toast.info(`View/Edit user: ${user.name}`);
    setMenuOpenId(null);
  };

  const handleDelete = (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      axios
        .delete(`https://123.456.789.111:444/users/${user.id}`)
        .then(() => {
          setUsers((prev) => prev.filter((u) => u.id !== user.id));
          toast.success(`Deleted user: ${user.name}`);
        })
        .catch((error) => {
          toast.error(`Failed to delete: ${error.message}`);
        });
    }
    setMenuOpenId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUser = () => {
    if (
      !newUser.firstName ||
      !newUser.lastName ||
      !newUser.email ||
      !newUser.password ||
      newUser.password !== newUser.confirmPassword
    ) {
      toast.error(
        "Please fill in all required fields and ensure passwords match"
      );
      return;
    }
    const newUserEntry = {
      id: Date.now(),
      name: `${newUser.firstName} ${newUser.lastName}`,
      email: newUser.email,
      status: "active",
      lastLogin: new Date().toISOString().split("T")[0],
    };
    setUsers((prev) => [...prev, newUserEntry]);
    setModalOpen(false);
    setNewUser({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
    toast.success("User added successfully");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <ToastContainer />
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl">Users</h1>
        <button
          className="bg-[#5857A1] text-white px-4 py-2 rounded-md hover:bg-[#4847a0]"
          onClick={() => setModalOpen(true)}
        >
          Add User
        </button>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50 overflow-auto">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
            >
              &#x2715;
            </button>
            <h2 className="text-xl font-semibold mb-4">Create User</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAddUser();
              }}
              className="space-y-6"
            >
              {/* User Details */}
              <div className="grid grid-cols-12 gap-6 items-center mb-6">
                <div className="col-span-3">
                  <h3 className="text-lg">User Details</h3>
                </div>
                <div className="col-span-9 flex space-x-6 items-center">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-4xl">
                      <span>
                        <CiUser className="text-black" size={40} />
                      </span>
                    </div>
                    <button
                      type="button"
                      className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100"
                      onClick={() => {
                        "";
                      }}
                    >
                      Upload Image
                    </button>
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block mb-1 font-semibold"
                        htmlFor="firstName"
                      >
                        First Name
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={newUser.firstName}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label
                        className="block mb-1 font-semibold"
                        htmlFor="lastName"
                      >
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={newUser.lastName}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label
                        className="block mb-1 font-semibold"
                        htmlFor="email"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={newUser.email}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                        required
                      />
                    </div>WANN
                    <div>
                      <label
                        className="block mb-1 font-semibold"
                        htmlFor="email"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="number"
                        value={newUser.phone}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded px-3 py-2"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label
                    className="block mb-1 font-semibold"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={newUser.password}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label
                    className="block mb-1 font-semibold"
                    htmlFor="confirmPassword"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={newUser.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    required
                  />
                </div>
              </div>

              {/* Organization Checkbox */}
              <div className="flex items-center space-x-2">
                <input
                  id="createOrganization"
                  name="createOrganization"
                  type="checkbox"
                  checked={newUser.createOrganization || false}
                  onChange={(e) =>
                    setNewUser((prev) => ({
                      ...prev,
                      createOrganization: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                />
                <label
                  htmlFor="createOrganization"
                  className="block text-sm font-medium text-gray-700"
                >
                  Create Organization
                </label>
              </div>

              {/* Address Details */}
              <div>
                <h3 className="font-semibold mb-2">Address Details</h3>
                <div className="mb-4">
                  <label className="block mb-1 font-semibold" htmlFor="street">
                    Street
                  </label>
                  <input
                    id="street"
                    name="street"
                    type="text"
                    value={newUser.street || ""}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="block mb-1 font-semibold" htmlFor="city">
                      City
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={newUser.city || ""}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-semibold" htmlFor="state">
                      State
                    </label>
                    <input
                      id="state"
                      name="state"
                      type="text"
                      value={newUser.state || ""}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>modal


                  
                  <div>
                    <label
                      className="block mb-1 font-semibold"
                      htmlFor="zipCode"
                    >
                      Zip Code
                    </label>
                    <input
                      id="zipCode"
                      name="zipCode"
                      type="text"
                      value={newUser.zipCode || ""}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                  <div>
                    <label
                      className="block mb-1 font-semibold"
                      htmlFor="country"
                    >
                      Country
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      value={newUser.country || ""}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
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

      {/* Subheading */}
      <div className="flex items-center space-x-2 text-gray-500 text-sm">
        <InfoIcon className="inline-block w-4 h-4 border-gray-400 rounded-full" />
        <span>Manage User Accounts</span>
      </div>

      {/* Search */}
      <div className="relative w-full md:w-1/3">
        <input
          type="text"
          placeholder="Search users"
          className="w-full pl-10 pr-4 py-2 shadow border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5857A1]"
        />
        <Search className="absolute top-2.5 left-3" size={18} />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#5857A1] text-white text-sm">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Last Updated</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <>
            {loading ? (
              <tbody>
                <tr>
                  <td colSpan="6">
                    <Skeleton count={10} height={40} />
                  </td>
                </tr>
              </tbody>
            ) : users.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No users found.
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody className="bg-white text-gray-700">
                {users.map((user) => (
                  <tr
                    key={user.id || user.email}
                    className="border-t border-gray-200"
                  >
                    <td className="px-4 py-3">{user.name}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          user.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{user.lastLogin}</td>
                    <td className="px-4 py-3 relative" ref={menuRef}>
                      <MoreVertical
                        size={18}
                        className="text-gray-500 cursor-pointer"
                        onClick={() => handleMenuToggle(user.id || user.email)}
                      />
                      {menuOpenId === (user.id || user.email) && (
                        <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-300 rounded shadow-md z-10">
                          <ul className="py-1">
                            <li>
                              <button
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                onClick={() => handleViewEdit(user)}
                              >
                                View/Edit
                              </button>
                            </li>
                            <li>
                              <button
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                                onClick={() => handleDelete(user)}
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

export default Users;
