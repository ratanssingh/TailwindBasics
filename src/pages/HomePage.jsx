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
          {[
            "HTML Utilities",
            "Responsive Design",
            "Hover & Focus States",
            "Layout with Flex & Grid",
          ].map((item) => (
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
      <section className="my-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          8) Features Section (6 Cards with Images)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card
            title="Web Development"
            description="Build modern, fast, and beautiful websites from scratch using the latest technologies."
            imageUrl="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          />
          <Card
            title="Software Development"
            description="Create robust and scalable software solutions for complex business problems."
            imageUrl="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
          />
          <Card
            title="UI/UX Design"
            description="Design intuitive and engaging user interfaces that provide a delightful user experience."
            imageUrl="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e"
          />
          <Card
            title="Mobile App Development"
            description="Develop cross-platform mobile apps with smooth performance and great design."
            imageUrl="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
          />
          <Card
            title="Cloud Solutions"
            description="Leverage the power of the cloud to build scalable, reliable, and secure applications."
            imageUrl="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2"
          />
          <Card
            title="AI & Machine Learning"
            description="Integrate AI-powered solutions to automate tasks and enhance decision making."
            imageUrl="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
          />
        </div>
      </section>

      <footer className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tailwind Basics
      </footer>
    </div>
  );
}
