import React from "react";
import { Link } from "react-router";


const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center max-w-lg">
        
        {/* Big 404 */}
        <h1 className="text-7xl font-extrabold text-gray-800 mb-4">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-500 mb-6">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-black text-white rounded-xl shadow-md hover:bg-gray-800 transition"
        >
          Go Back Home
        </Link>

       
      </div>
    </div>
  );
};

export default ErrorPage;