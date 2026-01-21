import React, { useState } from "react";
import { X } from "lucide-react";

export default function ApplyPopup({ job, onConfirm, onClose }) {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleConfirm = () => {
    if (selectedOption) {
      onConfirm(selectedOption);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-linear-to-br from-white to-blue-50 rounded-2xl shadow-2xl p-8 max-w-md w-full border-2 border-indigo-100 animate-slideIn">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-2 transition-all active:scale-90"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-bold mb-6 bg-linear-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
          📝 Application Status
        </h2>

        <div className="bg-linear-to-r from-indigo-50 to-blue-50 p-5 rounded-xl mb-8 border-l-4 border-indigo-600 shadow-sm">
          <p className="text-sm text-gray-600 font-semibold mb-2">
            Did you apply to:
          </p>
          <p className="font-bold text-lg text-gray-900 mb-1">{job.title}</p>
          <p className="text-sm text-gray-700 font-medium">🏢 {job.company}</p>
        </div>

        <div className="space-y-3 mb-8">
          <button
            onClick={() => setSelectedOption("Applied")}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left font-bold flex items-center gap-3 ${
              selectedOption === "Applied"
                ? "border-green-500 bg-linear-to-r from-green-50 to-emerald-50 text-green-800 shadow-lg scale-105"
                : "border-gray-200 bg-white text-gray-800 hover:border-green-400 hover:bg-green-50 hover:shadow-md"
            }`}
          >
            <span className="text-2xl">✅</span>
            <div>
              <p>Yes, I Applied</p>
              <p className="text-xs font-normal opacity-75">Just now</p>
            </div>
          </button>

          <button
            onClick={() => setSelectedOption("Applied Earlier")}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left font-bold flex items-center gap-3 ${
              selectedOption === "Applied Earlier"
                ? "border-purple-500 bg-linear-to-r from-purple-50 to-pink-50 text-purple-800 shadow-lg scale-105"
                : "border-gray-200 bg-white text-gray-800 hover:border-purple-400 hover:bg-purple-50 hover:shadow-md"
            }`}
          >
            <span className="text-2xl">🕐</span>
            <div>
              <p>Applied Earlier</p>
              <p className="text-xs font-normal opacity-75">Previously</p>
            </div>
          </button>

          <button
            onClick={() => setSelectedOption("Not Applied")}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left font-bold flex items-center gap-3 ${
              selectedOption === "Not Applied"
                ? "border-yellow-500 bg-linear-to-r from-yellow-50 to-orange-50 text-yellow-800 shadow-lg scale-105"
                : "border-gray-200 bg-white text-gray-800 hover:border-yellow-400 hover:bg-yellow-50 hover:shadow-md"
            }`}
          >
            <span className="text-2xl">👀</span>
            <div>
              <p>Just Browsing</p>
              <p className="text-xs font-normal opacity-75">Not applying now</p>
            </div>
          </button>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-bold hover:bg-gray-100 hover:border-gray-400 transition-all active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedOption}
            className="flex-1 px-4 py-3 rounded-lg bg-linear-to-r from-indigo-600 to-blue-600 text-white font-bold hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg hover:shadow-xl"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
