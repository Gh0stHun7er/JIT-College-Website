import React from "react";

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="relative w-16 h-16">
        {/* Outer rotating circle */}
        <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-spin"></div>

        {/* Inner rotating circle (opposite direction) */}
        <div className="absolute inset-2 border-4 border-blue-600 rounded-full animate-spin animation-reverse"></div>

        {/* Center dot */}
        <div className="absolute inset-6 bg-blue-600 rounded-full"></div>
      </div>

      {/* Loading text */}
      <span className="ml-6 text-xl font-semibold text-gray-700">
        Loading...
      </span>
    </div>
  );
}

export default LoadingSpinner;
