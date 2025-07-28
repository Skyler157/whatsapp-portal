import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
// import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Search, MoreVertical, InfoIcon } from "lucide-react";
import { FaCircleUser } from "react-icons/fa6";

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

  // New state for image preview URL
  const [imagePreview, setImagePreview] = useState(null);
  // Ref for hidden file input
  const fileInputRef = useRef(null);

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

  // Handle file input change for image upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      // Optionally, store the file in newUser state for backend upload
      setNewUser((prev) => ({
        ...prev,
        imageFile: file,
      }));
    }
  };

  // Trigger file input click
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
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
    setImagePreview(null);
    toast.success("User added successfully");
  };

  const [showOrgField, setShowOrgField] = useState(false);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      {/* <ToastContainer /> */}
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
            <div className="flex flex-col-2">
              <InfoIcon size={15} className="mt-1 mr-2" />
              <h2 className="text-xl font-medium">Create User</h2>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAddUser();
              }}
              className="space-y-6"
            >
              {/* User Details */}
              <div className="flex items-start border-b border-slate-200 pb-5">
                {/* Left Section: User Details */}
                <div className="w-2/5 pr-6">
                  <h3 className="text-sm mt-3">User Details</h3>
                </div>

                {/* Right Section: Input Fields */}
                <div className="w-3/5">
                  <div className="grid grid-cols-1 gap-6">
                    {/* Upload Image */}
                    <div className="grid grid-cols-3 items-center space-y-2">
                      <div className="rounded-full flex items-center justify-center text-gray-300 text-4xl">
                        {imagePreview ? (
                          <img
                            src={imagePreview}
                            alt="User Upload"
                            className="rounded-full w-16 h-16 object-cover"
                          />
                        ) : (
                          <FaCircleUser size={50} />
                        )}
                      </div>
                      <button
                        type="button"
                        className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100"
                        onClick={handleUploadClick}
                      >
                        Upload Image
                      </button>
                      {/* Hidden file input */}
                      <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                      />
                    </div>

                    {/* Name Fields */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-1" htmlFor="firstName">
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
                        <label className="block mb-1" htmlFor="lastName">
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
                    </div>

                    {/* Contact Fields */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-1" htmlFor="email">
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
                      </div>
                      <div>
                        <label className="block mb-1" htmlFor="phone">
                          Phone
                        </label>
                        <PhoneInput
                          country={"ke"} // Default to Kenya
                          value={newUser.phone}
                          onChange={(phone) =>
                            setNewUser((prev) => ({ ...prev, phone }))
                          }
                          inputClass="custom-phone-input border border-gray-300 rounded px-3 py-2"
                          buttonClass="!border-gray-300"
                          inputProps={{
                            name: "phone",
                            required: true,
                          }}
                        />
                      </div>
                    </div>

                    {/* Password Fields */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-1" htmlFor="password">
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
                        <label className="block mb-1" htmlFor="confirmPassword">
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
                  </div>
                </div>
              </div>
              {/* organization */}
              <div className="flex items-start border-b border-slate-200 py-5">
                <div className="w-2/5 pr-6">
                  <h3 className="text-sm mt-3">Organization</h3>
                </div>
                <div className="w-3/5">
                  <div className="grid grid-cols-1 gap-6">
                    {/* ✅ Checkbox */}
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={showOrgField}
                        onChange={(e) => setShowOrgField(e.target.checked)}
                        className="form-checkbox h-4 w-4 text-blue-600"
                      />
                      <span className="text-sm">Create Organization</span>
                    </label>
                    {showOrgField && (
                      <div>
                        <label className="block mb-1" htmlFor="orgName">Organization Name</label>
                        <input
                          type="text"
                          // placeholder="Enter organization name"
                          className="border border-gray-300 rounded px-3 py-2 w-full"
                          required
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start mb-6pb-5">
                <div className="w-2/5 pr-6">
                  <h3 className="text-sm mt-1">Address Details</h3>
                </div>

                <div className="w-3/5">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block mb-1" htmlFor="street">
                          Street
                        </label>
                        <input
                          id="street"
                          name="street"
                          type="text"
                          value={newUser.street}
                          onChange={handleInputChange}
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          required
                        />
                      </div>
                    </div>

                    {/* Contact Fields */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-1" htmlFor="city">
                          City
                        </label>
                        <input
                          id="city"
                          name="city"
                          type="text"
                          value={newUser.city}
                          onChange={handleInputChange}
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          required
                        />
                      </div>
                      <div>
                        <label className="block mb-1" htmlFor="state">
                          State
                        </label>
                        <input
                          id="state"
                          name="state"
                          type="text"
                          value={newUser.state}
                          onChange={handleInputChange}
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-1" htmlFor="zip">
                          Zip Code
                        </label>
                        <input
                          id="zip"
                          name="zip"
                          type="text"
                          value={newUser.zip}
                          onChange={handleInputChange}
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          required
                        />
                      </div>
                      <div>
                        <label className="block mb-1" htmlFor="country">
                          Country
                        </label>
                        <select
                          id="country"
                          name="country"
                          value={newUser.country}
                          onChange={handleInputChange}
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          required
                        >
                          <option value=""></option>
                          {[
                            "Afghanistan",
                            "Albania",
                            "Algeria",
                            "Andorra",
                            "Angola",
                            "Antigua and Barbuda",
                            "Argentina",
                            "Armenia",
                            "Australia",
                            "Austria",
                            "Azerbaijan",
                            "Bahamas",
                            "Bahrain",
                            "Bangladesh",
                            "Barbados",
                            "Belarus",
                            "Belgium",
                            "Belize",
                            "Benin",
                            "Bhutan",
                            "Bolivia",
                            "Bosnia and Herzegovina",
                            "Botswana",
                            "Brazil",
                            "Brunei",
                            "Bulgaria",
                            "Burkina Faso",
                            "Burundi",
                            "Cabo Verde",
                            "Cambodia",
                            "Cameroon",
                            "Canada",
                            "Central African Republic",
                            "Chad",
                            "Chile",
                            "China",
                            "Colombia",
                            "Comoros",
                            "Congo (Congo-Brazzaville)",
                            "Costa Rica",
                            "Croatia",
                            "Cuba",
                            "Cyprus",
                            "Czech Republic",
                            "Democratic Republic of the Congo",
                            "Denmark",
                            "Djibouti",
                            "Dominica",
                            "Dominican Republic",
                            "Ecuador",
                            "Egypt",
                            "El Salvador",
                            "Equatorial Guinea",
                            "Eritrea",
                            "Estonia",
                            "Eswatini",
                            "Ethiopia",
                            "Fiji",
                            "Finland",
                            "France",
                            "Gabon",
                            "Gambia",
                            "Georgia",
                            "Germany",
                            "Ghana",
                            "Greece",
                            "Grenada",
                            "Guatemala",
                            "Guinea",
                            "Guinea-Bissau",
                            "Guyana",
                            "Haiti",
                            "Honduras",
                            "Hungary",
                            "Iceland",
                            "India",
                            "Indonesia",
                            "Iran",
                            "Iraq",
                            "Ireland",
                            "Israel",
                            "Italy",
                            "Ivory Coast",
                            "Jamaica",
                            "Japan",
                            "Jordan",
                            "Kazakhstan",
                            "Kenya",
                            "Kiribati",
                            "Kuwait",
                            "Kyrgyzstan",
                            "Laos",
                            "Latvia",
                            "Lebanon",
                            "Lesotho",
                            "Liberia",
                            "Libya",
                            "Liechtenstein",
                            "Lithuania",
                            "Luxembourg",
                            "Madagascar",
                            "Malawi",
                            "Malaysia",
                            "Maldives",
                            "Mali",
                            "Malta",
                            "Marshall Islands",
                            "Mauritania",
                            "Mauritius",
                            "Mexico",
                            "Micronesia",
                            "Moldova",
                            "Monaco",
                            "Mongolia",
                            "Montenegro",
                            "Morocco",
                            "Mozambique",
                            "Myanmar",
                            "Namibia",
                            "Nauru",
                            "Nepal",
                            "Netherlands",
                            "New Zealand",
                            "Nicaragua",
                            "Niger",
                            "Nigeria",
                            "North Korea",
                            "North Macedonia",
                            "Norway",
                            "Oman",
                            "Pakistan",
                            "Palau",
                            "Palestine",
                            "Panama",
                            "Papua New Guinea",
                            "Paraguay",
                            "Peru",
                            "Philippines",
                            "Poland",
                            "Portugal",
                            "Qatar",
                            "Romania",
                            "Russia",
                            "Rwanda",
                            "Saint Kitts and Nevis",
                            "Saint Lucia",
                            "Saint Vincent and the Grenadines",
                            "Samoa",
                            "San Marino",
                            "Sao Tome and Principe",
                            "Saudi Arabia",
                            "Senegal",
                            "Serbia",
                            "Seychelles",
                            "Sierra Leone",
                            "Singapore",
                            "Slovakia",
                            "Slovenia",
                            "Solomon Islands",
                            "Somalia",
                            "South Africa",
                            "South Korea",
                            "South Sudan",
                            "Spain",
                            "Sri Lanka",
                            "Sudan",
                            "Suriname",
                            "Sweden",
                            "Switzerland",
                            "Syria",
                            "Taiwan",
                            "Tajikistan",
                            "Tanzania",
                            "Thailand",
                            "Timor-Leste",
                            "Togo",
                            "Tonga",
                            "Trinidad and Tobago",
                            "Tunisia",
                            "Turkey",
                            "Turkmenistan",
                            "Tuvalu",
                            "Uganda",
                            "Ukraine",
                            "United Arab Emirates",
                            "United Kingdom",
                            "United States",
                            "Uruguay",
                            "Uzbekistan",
                            "Vanuatu",
                            "Vatican City",
                            "Venezuela",
                            "Vietnam",
                            "Yemen",
                            "Zambia",
                            "Zimbabwe",
                          ].map((country) => (
                            <option key={country} value={country}>
                              {country}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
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
        <Search className="absolute top-1.5 left-3" size={18} />
      </div>

      {/* Table */}
      <div className="overflow-x-visible overflow-y-visible">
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
                        size={25}
                        className="text-gray-500 cursor-pointer hover:bg-gray-50 hover:rounded-full duration-200 p-2"
                        onClick={() => handleMenuToggle(user.id || user.email)}
                      />
                      {menuOpenId === (user.id || user.email) && (
                        <div className="absolute right-0 mt-2 w-32 bg-white rounded shadow-md z-10">
                          <ul className="py-1">
                            <li>
                              <button
                                className="block w-full text-left rounded px-4 py-2 hover:bg-gray-300"
                                onClick={() => handleViewEdit(user)}
                              >
                                View/Edit
                              </button>
                            </li>
                            <li>
                              <button
                                className="block w-full rounded text-left px-4 py-2 hover:bg-red-300 text-red-600"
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
