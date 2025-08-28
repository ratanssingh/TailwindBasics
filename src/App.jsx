// import React from 'react';
// import HomePage from './pages/HomePage';

// function App() {
//   return (
//     <HomePage />
//   );
// }

// export default App;
import React from "react";

export default function App() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-10">
      {/* Navbar */}
      <nav className="bg-white shadow-sm rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 sticky top-0 z-10">
        <div className="font-semibold text-lg">Tailwind Basics</div>
        <ul className="flex flex-col md:flex-row gap-3 md:gap-6">
          <li><a className="hover:text-blue-600" href="#buttons">Buttons</a></li>
          <li><a className="hover:text-blue-600" href="#image">Image</a></li>
          <li><a className="hover:text-blue-600" href="#mini">Mini Page</a></li>
        </ul>
      </nav>

      {/* Responsive heading with gradient text */}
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

      {/* Button Styling */}
      <section id="buttons" className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold">1) Button Styling</h3>
        <div className="flex flex-wrap gap-4">
          <button
            className="
              rounded-lg bg-gray-200 px-4 py-2 
              hover:bg-gray-300 active:bg-gray-400 
              transition-colors
            "
          >
            Default / Hover / Active
          </button>

          <button
            className="
              rounded-full bg-gray-200 px-5 py-2.5 
              hover:bg-gray-300 active:bg-gray-400
              transition-colors
            "
          >
            Pill Button
          </button>
        </div>
      </section>

      {/* Image with Hover Effect */}
      <section id="image" className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold">2) Image with Hover Effect</h3>
        <div className="max-w-xl overflow-hidden rounded-xl shadow-lg">
          <img
            className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
            alt="Sample"
          />
        </div>
      </section>

      {/* List Styling */}
      <section className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold">3) List Styling</h3>
        <ul className="list-disc list-inside pl-5 space-y-1">
          {["HTML Utilities", "Responsive Design", "Hover & Focus States", "Layout with Flex & Grid"].map((item) => (
            <li key={item} className="hover:text-blue-600 cursor-pointer">
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Card Component */}
      <section className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold">4) Card Component</h3>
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
      </section>

      {/* Table Styling */}
      <section className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold">5) Table Styling</h3>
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
      </section>

      {/* Input Form */}
      <section className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold">6) Input Form</h3>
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
      </section>

      {/* Responsive Grid Layout of 6 cards */}
      <section className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-semibold">7) Responsive Grid (6 Cards)</h3>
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
      </section>

      {/* Mini Responsive Page (Combine All) */}
      <section id="mini" className="bg-white rounded-xl shadow-sm p-6 space-y-8">
        <h3 className="text-lg font-semibold">8) Mini Responsive Page</h3>

        {/* Hero */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <h2 className="text-3xl lg:text-5xl font-extrabold bg-gradient-to-r from-fuchsia-500 to-blue-600 bg-clip-text text-transparent">
              Build Beautiful UIs Fast
            </h2>
            <p className="text-gray-600">
              Utility-first classes let you design directly in your markup.
            </p>
            <div className="flex gap-3">
              <button className="rounded-lg bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 active:bg-blue-800 transition-colors">
                Get Started
              </button>
              <button className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300 active:bg-gray-400 transition-colors">
                Docs
              </button>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-lg">
            <img
              className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
              alt="Hero"
            />
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ["Fast", "Design quickly with utilities."],
            ["Responsive", "Mobile-first responsive classes."],
            ["Composable", "Mix and match intuitively."],
          ].map(([title, desc]) => (
            <div key={title} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-white">
              <div className="h-24 w-full rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 mb-3" />
              <h4 className="font-semibold">{title}</h4>
              <p className="text-sm text-gray-600">{desc}</p>
              <button className="mt-3 rounded-lg bg-gray-200 px-3 py-2 hover:bg-gray-300 active:bg-gray-400 transition-colors">
                Learn more
              </button>
            </div>
          ))}
        </div>

        {/* Table section */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 border-collapse text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2">Feature</th>
                <th className="border border-gray-300 px-4 py-2">Benefit</th>
                <th className="border border-gray-300 px-4 py-2">Rating</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Utilities", "Speed up layout", "★★★★★"],
                ["Responsive", "Mobile-first", "★★★★★"],
                ["Hover/Focus", "Better UX", "★★★★☆"],
                ["Grid/Flex", "Clean layouts", "★★★★★"],
              ].map((row, i) => (
                <tr key={i} className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-colors">
                  {row.map((cell, j) => (
                    <td key={j} className="border border-gray-300 px-4 py-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Contact form */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-700">Name</label>
            <input className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-700">Email</label>
            <input type="email" className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="text-sm text-gray-700">Message</label>
            <textarea rows="4" className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500" />
          </div>
          <div className="md:col-span-2">
            <button className="rounded-lg bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 active:bg-blue-800 transition-colors">
              Send
            </button>
          </div>
        </form>
      </section>

      <footer className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tailwind Basics
      </footer>
    </div>
  );
}
