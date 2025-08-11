// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../assets/logo.png";

// const Login = () => {
//   const [showChannelModal, setShowChannelModal] = useState(false);

//   const handleLoginSubmit = (e) => {
//     e.preventDefault();
//     setShowChannelModal(true);
//   };

//   const [selectedChannel, setSelectedChannel] = useState("whatsapp");
//   const channels = [
//     { id: "whatsapp", label: "WhatsApp" },
//     { id: "instagram", label: "Instagram" },
//     { id: "linkedin", label: "LinkedIn" },
//     { id: "facebook", label: "Facebook" },
//   ];




//   return (
//     <div className="min-h-screen flex items-center justify-center bg-white px-4">
//       <div className="max-w-md w-full space-y-8">
//         <div className="flex flex-col items-center">
//           <img className="h-40" src={logo} alt="Tilil Technologies" />
//           <h2 className="mt-6 text-center text-3xl font-semibold text-gray-900">
//             Login to your account
//           </h2>
//           <p className="mt-2 text-center text-sm text-gray-600">
//             Don't have an account?{" "}
//             <Link
//               to="/logon"
//               className="underline text-gray-500 hover:text-indigo-500 hover:underline"
//             >
//               Create one here
//             </Link>
//           </p>
//         </div>
//         <form className="mt-8 space-y-6" onSubmit={handleLoginSubmit}>
//           <div className="mt-4">
//             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               name="email"
//               id="email"
//               placeholder=""
//               className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//               required
//             />
//           </div>
//           <div className="mt-4">
//             <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               id="password"
//               placeholder=""
//               className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//               required
//             />
//           </div>

//           <div className="flex items-center justify-between mt-4">
//             <div className="flex items-center">
//               <input
//                 id="remember_me"
//                 name="remember_me"
//                 type="checkbox"
//                 className="h-4 w-4 accent-indigo-600 focus:ring-indigo-800 border-gray-300 rounded"
//               />
//               <label
//                 htmlFor="remember_me"
//                 className="ml-2 block text-sm text-gray-500"
//               >
//                 Remember me
//               </label>
//             </div>

//             <div className="text-sm text-gray-700 font-medium">
//               Forgot password?
//               <Link to="/reset" className="ml-2 text-indigo-600 hover:text-indigo-800 underline">
//                 Reset
//               </Link>
//             </div>

//           </div>

//           <div className="mt-6">
//             <button
//               type="submit"
//               className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-900 hover:bg-indigo-950 focus:outline-none"
//             >
//               Login to your account
//             </button>
//           </div>
//         </form>
//       </div>

//       {showChannelModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full">
//             <h3 className="text-lg font-medium text-gray-900 mb-4">
//               Select channel
//             </h3>
//             <select
//               value={selectedChannel}
//               onChange={(e) => setSelectedChannel(e.target.value)}
//               className="block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
//             >
//               {channels.map((channel) => (
//                 <option key={channel.id} value={channel.id}>
//                   {channel.label}
//                 </option>
//               ))}
//             </select>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setShowChannelModal(false)}
//                 className="px-4 py-2 bg-indigo-900 text-white rounded-md hover:bg-indigo-950 focus:outline-none"
//               >
//                 Confirm
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Login;





import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const isAuthenticated = true


  const handleLoginSubmit = (e) => {
    e.preventDefault();
    isAuthenticated ? navigate("/whatsapp") : navigate("/telegram") 

  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="flex flex-col items-center">
          <img className="h-40" src={logo} alt="Tilil Technologies" />
          <h2 className="mt-6 text-center text-3xl font-semibold text-gray-900">
            Login to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="underline text-gray-500 hover:text-indigo-500 hover:underline"
            >
              Create one here
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLoginSubmit}>
          <div className="mt-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder=""
              className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div className="mt-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder=""
              className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center">
              <input
                id="remember_me"
                name="remember_me"
                type="checkbox"
                className="h-4 w-4 accent-indigo-600 focus:ring-indigo-800 border-gray-300 rounded"
              />
              <label
                htmlFor="remember_me"
                className="ml-2 block text-sm text-gray-500"
              >
                Remember me
              </label>
            </div>

            <div className="text-sm text-gray-700 font-medium">
              Forgot password?
              <Link to="/reset" className="ml-2 text-indigo-600 hover:text-indigo-800 underline">
                Reset
              </Link>
            </div>

          </div>

          <div className="mt-6">
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-900 hover:bg-indigo-950 focus:outline-none"
            >
              Login to your account
            </button>
          </div>
        </form>
      </div>


    </div>
  );
};

export default Login;
