import React from "react";

export default function ResponsiveGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 bg-white hover:shadow-md transition-shadow">
          <div className="h-28 w-full rounded-lg bg-gradient-to-r from-indigo-100 to-sky-100 mb-3" />
          <h4 className="font-semibold">Card {i + 1}</h4>
          <p className="text-sm text-gray-600">
            Responsive grid with gap and hover shadow.
          </p>
        </div>
      ))}
    </div>
  );
}
