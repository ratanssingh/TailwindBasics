import React from "react";

export default function Header() {
  return (
    <header className="text-center space-y-3">
      <h2
        className="
          text-xl md:text-3xl lg:text-5xl 
          font-extrabold 
          bg-gradient-to-r from-sky-500 to-indigo-500 
          bg-clip-text text-transparent
        "
      >
        Tailwind CSS Basics Exploration
      </h2>
      <p className="text-gray-600">
        Hover, focus, active, responsive modifiers, flex, grid & more.
      </p>
    </header>
  );
}