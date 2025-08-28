import React from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import Section from "../components/Section";
import Card from "../components/Card";
import Table from "../components/Table";
import Form from "../components/Form";
import ResponsiveGrid from "../components/ResponsiveGrid";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-10">
      <Navbar />
      <Header />

      <Section id="buttons" title="1) Button Styling">
        <div className="flex flex-wrap gap-4">
          <button className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300 active:bg-gray-400 transition-colors">
            Default / Hover / Active
          </button>
          <button className="rounded-full bg-gray-200 px-5 py-2.5 hover:bg-gray-300 active:bg-gray-400 transition-colors">
            Pill Button
          </button>
        </div>
      </Section>

      <Section id="image" title="2) Image with Hover Effect">
        <div className="max-w-xl overflow-hidden rounded-xl shadow-lg">
          <img
            className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
            alt="Sample"
          />
        </div>
      </Section>

      <Section title="3) List Styling">
        <ul className="list-disc list-inside pl-5 space-y-1">
          {["HTML Utilities", "Responsive Design", "Hover & Focus States", "Layout with Flex & Grid"].map((item) => (
            <li key={item} className="hover:text-blue-600 cursor-pointer">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="4) Card Component">
        <Card />
      </Section>

      <Section title="5) Table Styling">
        <Table />
      </Section>

      <Section title="6) Input Form">
        <Form />
      </Section>
      
      <Section title="7) Responsive Grid (6 Cards)">
        <ResponsiveGrid />
      </Section>
      <section id="mini" className="bg-white rounded-xl shadow-sm p-6 space-y-8">
        <h3 className="text-lg font-semibold">8) Mini Responsive Page</h3>
      </section>

      <footer className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tailwind Basics
      </footer>
    </div>
  );
}