import React from "react";
import Card from "./Card";

const cardData = [
  {
    title: "Web Development",
    description: "Build modern, fast, and beautiful websites from scratch.",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    title: "Software Development",
    description: "Create robust and scalable software solutions for problems.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
  {
    title: "UI/UX Design",
    description: "Design intuitive and engaging user interfaces for users.",
    imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
  },
  {
    title: "Mobile App Development",
    description: "Develop cross-platform mobile apps with great design.",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
  },
  {
    title: "Cloud Solutions",
    description: "Leverage the cloud to build scalable and reliable applications.",
    imageUrl: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
  },
  {
    title: "AI & Machine Learning",
    description: "Integrate AI to automate tasks and enhance decision making.",
    imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  },
];

export default function ResponsiveGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cardData.map((card) => (
        <Card
          key={card.title} 
          title={card.title}
          description={card.description}
          imageUrl={card.imageUrl}
        />
      ))}
    </div>
  );
}