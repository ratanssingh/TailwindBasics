import React from "react";

export default function Card() {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-xl overflow-hidden">
      <img
        className="h-44 w-full object-cover"
        src="https://images.unsplash.com/photo-1522199710521-72d69614c702?q=80&w=1200&auto=format&fit=crop"
        alt="Card"
      />
      <div className="p-4 space-y-2">
        <h4 className="font-semibold text-gray-900">Starter Card</h4>
        <p className="text-gray-600 text-sm">
          A simple card with image, title, description and a button.
        </p>
        <button className="mt-2 rounded-lg bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 active:bg-blue-800 transition-colors">
          Action
        </button>
      </div>
    </div>
  );
}