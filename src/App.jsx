import React, { useState } from "react";
import Header from "./components/Header";
import Editor from "./components/Editor";
import Preview from "./components/Preview";

export default function App() {
  const [markdown, setMarkdown] = useState("# Hello, Markdown!");

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <Header />

      {/* Main Section */}
      <main className="flex flex-1 flex-col p-6 gap-6">
        {/* Editor + Preview Panels */}
        <div className="flex flex-1 gap-6">
          {/* Editor Panel */}
          <div className="w-1/2 h-[80vh] bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg">
            <Editor markdown={markdown} setMarkdown={setMarkdown} />
          </div>

          {/* Preview Panel */}
          <div className="w-1/2 h-[80vh] bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg">
            <Preview markdown={markdown} />
          </div>
        </div>
      </main>
    </div>
  );
}
