import React from "react";
export default function Card({ title, img, temp1, temp2, darkMode }) {
  return (
    <>
      <div
        className={`flex flex-col w-28 h-40 items-center justify-center gap-3 text-white ${
          darkMode ? "bg-[#1E213A]" : "bg-[#1370db]"
        }`}
      >
        <h2 className="text-white font-bold">{title}</h2>
        <img src={img} alt="tarjeta1" width={50} height={50} />
        <p className="text-white font-semibold">
          {temp1} -{temp2}
        </p>
      </div>
    </>
  );
}
