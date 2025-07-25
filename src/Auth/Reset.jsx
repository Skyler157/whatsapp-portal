import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Reset = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="flex flex-col items-center">
          <img className="h-40 w-auto" src={logo} alt="Tilil Technologies" />
          <h2 className="mt-6 text-center text-3xl font-semibold text-gray-900">
            Reset password
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Remembered password?{" "}
            <Link
              to="/login"
              className="font-medium text-gary-600 underline hover:text-indigo-500"
            >
              Login
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" action="#" method="POST">
          <div className="w-full">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 text-sm"
              placeholder=""
              required
              autoComplete="email"
            />
          </div>


          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-900 hover:bg-indigo-950 focus:outline-none "
            >
              Send password reset link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Reset;
