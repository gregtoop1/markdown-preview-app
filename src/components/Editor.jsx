import React from "react";
import Toolbar from "./Toolbar";

export default function Editor({ markdown, setMarkdown }) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-lg shadow-md border border-gray-300 overflow-hidden transition-all duration-300">
      {/* Toolbar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 shadow-md">
        <Toolbar markdown={markdown} setMarkdown={setMarkdown} />
      </div>

      {/* Markdown input area */}
      <textarea
        className="flex-1 w-full p-4 bg-white/90 backdrop-blur-sm border-none focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-800 placeholder-gray-500 font-mono rounded-b-lg"
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
        placeholder="Start typing your Markdown here..."
      />
    </div>
  );
}
