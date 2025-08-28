import React from "react";

export default function Table() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300 border-collapse text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Role</th>
            <th className="border border-gray-300 px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Alice", "Designer", "Active"],
            ["Bob", "Developer", "Active"],
            ["Cathy", "PM", "On Leave"],
            ["Dan", "QA", "Active"],
          ].map((row, i) => (
            <tr
              key={i}
              className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-colors"
            >
              {row.map((cell, j) => (
                <td key={j} className="border border-gray-300 px-4 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}