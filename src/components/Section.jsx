import React from "react";

export default function Section({ title, id, children }) {
  return (
    <section id={id} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      {children}
    </section>
  );
}