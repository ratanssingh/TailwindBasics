import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 sticky top-0 z-10">
      <div className="font-semibold text-lg">Tailwind Basics</div>
      <ul className="flex flex-col md:flex-row gap-3 md:gap-6">
        <li><a className="hover:text-blue-600" href="#buttons">Buttons</a></li>
        <li><a className="hover:text-blue-600" href="#image">Image</a></li>
        <li><a className="hover:text-blue-600" href="#mini">Mini Page</a></li>
      </ul>
    </nav>
  );
}