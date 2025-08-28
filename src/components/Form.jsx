import React from "react";

export default function Form() {
  return (
    <form className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-700">Name</label>
        <input
          className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500"
          placeholder="Jane Doe"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-700">Email</label>
        <input
          type="email"
          className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500"
          placeholder="jane@example.com"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-700">Password</label>
        <input
          type="password"
          className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500"
          placeholder="••••••••"
        />
      </div>
      <div className="md:col-span-3">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 active:bg-blue-800 transition-colors"
        >
          Submit
        </button>
      </div>
    </form>
  );
}