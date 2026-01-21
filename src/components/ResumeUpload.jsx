import React, { useState } from "react";
import { Upload } from "lucide-react";

export default function ResumeUpload({ onUpload }) {
  const [resumeText, setResumeText] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      setResumeText(text);
      onUpload(text);
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (
      file &&
      (file.type === "text/plain" || file.type === "application/pdf")
    ) {
      handleFileUpload(file);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full border border-gray-100">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full mb-4 shadow-lg">
            <span className="text-2xl">🤖</span>
          </div>
          <h1 className="text-3xl font-extrabold text-indigo-700">
            JobMatch AI
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            AI-Powered Job Matching Assistant
          </p>
        </div>

        <p className="text-center text-gray-700 font-semibold mb-4">
          📄 Upload your resume to get started
        </p>

        {/* Drag & Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
            isDragging
              ? "border-indigo-500 bg-indigo-50 shadow-md scale-105"
              : "border-gray-200 bg-gray-50 hover:bg-white"
          }`}
        >
          <div className="mb-4 flex justify-center">
            <Upload
              className={`transition-colors ${
                isDragging ? "text-indigo-600" : "text-gray-400"
              }`}
              size={48}
            />
          </div>
          <p className="text-gray-700 font-semibold mb-1">
            Drop your resume here
          </p>
          <p className="text-gray-500 text-sm mb-4">
            Supports TXT and PDF files
          </p>
          <label className="inline-block">
            <input
              type="file"
              accept=".txt,.pdf"
              onChange={(e) => handleFileUpload(e.target.files[0])}
              className="hidden"
            />
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-2 rounded-lg cursor-pointer hover:from-indigo-700 hover:to-blue-700 active:scale-95 transition-all font-medium shadow">
              📁 Choose File
            </span>
          </label>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-sm text-gray-500 font-medium">or</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Textarea */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            ✏️ Paste your resume text:
          </label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Senior Developer with 5+ years experience in React, TypeScript, Node.js..."
            className="w-full h-36 p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none text-gray-700 placeholder-gray-400 transition"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={() => onUpload(resumeText)}
          disabled={!resumeText.trim()}
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold py-3 rounded-xl hover:from-indigo-700 hover:to-blue-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
        >
          Continue to Job Feed
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-500 text-center mt-4">
          ✨ We'll use AI to match you with the perfect jobs
        </p>
      </div>
    </div>
  );
}
