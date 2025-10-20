import React from "react";
import { useNavigate } from "react-router-dom";

export default function ErrorBoundary({ error }) {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-50 text-center px-4">
      <h1 className="text-4xl font-bold text-red-500 mb-4">Something went wrong 😢</h1>
      <p className="text-lg text-gray-700 mb-6">{error?.message || "An unexpected error occurred."}</p>
      <button
        onClick={() => navigate("/")}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md transition"
      >
        Go Home
      </button>
    </div>
  );
}
