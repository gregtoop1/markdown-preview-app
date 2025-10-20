import React from "react";

export default function SaveButton({ markdown, filename = "markdown.md" }) {
  const handleSave = () => {
    try {
      const content = markdown ?? "";
      const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      // append -> click -> remove to make it work on all browsers
      document.body.appendChild(a);
      a.click();
      a.remove();

      // free memory
      URL.revokeObjectURL(url);
    } catch (err) {
      // simple fallback: alert user
      alert("Could not save file. Try again.");
      console.error("SaveButton error:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSave}
      className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
      aria-label="Save markdown file"
      title="Download markdown file"
    >
      Save .md
    </button>
  );
}
