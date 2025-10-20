import React from "react";
import { Link } from "react-router-dom";
import { FileText, Eye } from "lucide-react";

export default function Header() {
  return (
    <header className="backdrop-blur-lg bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/20 rounded-xl shadow-md hover:scale-105 transition-transform duration-200">
            <FileText size={22} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Markdown <span className="text-yellow-300">Preview</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            to="/"
            className="hover:text-yellow-300 transition-all hover:underline underline-offset-4"
          >
            Home
          </Link>
          <Link
            to="/error-test"
            className="hover:text-yellow-300 transition-all hover:underline underline-offset-4"
          >
            Error Test
          </Link>

          {/* Live Preview Tag */}
          <div className="flex items-center gap-2 bg-white/20 text-white px-3 py-1.5 rounded-lg shadow-md border border-white/30">
            <Eye size={16} />
            <span className="text-sm font-semibold">Live Preview</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
