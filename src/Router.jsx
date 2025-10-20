import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";

// This route will intentionally throw an error
function ErrorTest() {
  throw new Error("Test error triggered!");
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorBoundary />, // custom error page for App
  },
  {
    path: "/error-test",
    element: <ErrorTest />,
    errorElement: <ErrorBoundary />, // custom error page for ErrorTest
  },
  {
    path: "*",
    element: (
      <div className="h-screen flex flex-col justify-center items-center text-center">
        <h1 className="text-4xl font-bold text-red-500 mb-4">404</h1>
        <p className="text-lg text-gray-600">Page Not Found</p>
      </div>
    ),
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} fallbackElement={<ErrorBoundary />} />;
}
