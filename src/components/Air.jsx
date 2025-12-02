import React from "react";

export default function Air({ value, darkMode }) {
  return (
    <div
      className={`w-full h-48 flex flex-col items-center justify-center gap-7 text-white ${
        darkMode ? "bg-[#1E213A]" : "bg-[#1370db]"
      }`}
    >
      <h2 className="text-lg font-bold mb-4">Air Presure</h2>
      <div className="text-5xl font-bold">
        {value} <span className="text-xl">mb</span>
      </div>
    </div>
  );
}
