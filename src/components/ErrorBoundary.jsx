import React from "react";
import { useNavigate } from "react-router-dom";

export default function ErrorBoundary({ error }) {
  const navigate = useNavigate();

  const handleReload = () => {
    window.location.reload(); // reloads the page
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-50 text-center">
      <div className="bg-white shadow-lg rounded-lg p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-red-500 mb-4">
          Something went wrong 😢
        </h1>
        <p className="text-gray-700 mb-6">{error?.message || "An unexpected error occurred."}</p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/")}
            className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Go Home
          </button>

          <button
            onClick={handleReload}
            className="px-5 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
