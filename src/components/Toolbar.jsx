import React, { useRef } from "react";
import {
  Bold,
  Italic,
  Link as LinkIcon,
  Image,
  Code,
  List,
  Heading,
  FolderOpen,
  Download,
} from "lucide-react";

export default function Toolbar({ setMarkdown, markdown }) {
  const fileInputRef = useRef(null);

  const insert = (text) => {
    setMarkdown((prev) => (prev ? prev + "\n" + text : text));
  };

  const handleOpenFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setMarkdown(event.target.result ?? "");
      e.target.value = "";
    };
    reader.onerror = () => alert("Unable to read file. Please try again.");
    reader.readAsText(file);
  };

  const handleSave = () => {
    try {
      const content = markdown ?? "";
      const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "document.md";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Could not save file. Try again.");
      console.error("Save error:", err);
    }
  };

  const colorfulButton = (icon, color, title, onClick) => (
    <button
      onClick={onClick}
      title={title}
      className={`p-2.5 rounded-lg transition-all duration-200 flex items-center justify-center shadow-md hover:scale-105 active:scale-95 ${color}`}
    >
      {icon}
    </button>
  );

  return (
    <div className="flex items-center flex-wrap gap-3 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-3 rounded-xl border border-gray-200 shadow-inner mb-3">
      {colorfulButton(<Bold size={18} className="text-blue-600" />, "bg-white hover:bg-blue-50", "Bold", () =>
        insert("**bold**")
      )}
      {colorfulButton(<Italic size={18} className="text-purple-600" />, "bg-white hover:bg-purple-50", "Italic", () =>
        insert("_italic_")
      )}
      {colorfulButton(<Heading size={18} className="text-amber-600" />, "bg-white hover:bg-amber-50", "Heading", () =>
        insert("# Heading")
      )}
      {colorfulButton(<List size={18} className="text-green-600" />, "bg-white hover:bg-green-50", "List", () =>
        insert("- list item")
      )}
      {colorfulButton(<LinkIcon size={18} className="text-blue-700" />, "bg-white hover:bg-blue-50", "Link", () =>
        insert("[link text](https://)")
      )}
      {colorfulButton(<Image size={18} className="text-pink-600" />, "bg-white hover:bg-pink-50", "Image", () =>
        insert("![alt text](image-url)")
      )}
      {colorfulButton(<Code size={18} className="text-indigo-600" />, "bg-white hover:bg-indigo-50", "Inline code", () =>
        insert("`inline code`")
      )}
      {colorfulButton(<Code size={18} className="text-orange-600" />, "bg-white hover:bg-orange-50", "Code block", () =>
        insert("```javascript\n// code block\n```")
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".md,text/markdown"
        onChange={handleOpenFile}
        className="hidden"
      />

      {colorfulButton(<FolderOpen size={18} className="text-blue-800" />, "bg-white hover:bg-blue-100", "Open .md", () =>
        fileInputRef.current && fileInputRef.current.click()
      )}
      {colorfulButton(<Download size={18} className="text-green-700" />, "bg-white hover:bg-green-100", "Save .md", handleSave)}
    </div>
  );
}
