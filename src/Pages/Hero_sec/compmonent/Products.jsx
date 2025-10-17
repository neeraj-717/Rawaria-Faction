import React from "react";
import { motion } from "framer-motion";

// Data for the sections
const sections = [
  {
    type: "Research Report",
    title: "AI and your operating model: Radically new ways of working",
    image: "https://rawariafashion.com/wp-content/uploads/2024/07/63-600x900.jpg",
    content: "Traditional workflows, functions, jobs, and skills will evolve with gen AI. Learn how you can accelerate reinvention with an operating model that integrates tech, talent, and processes to drive sustainable growth.",
  },
  {
    type: "Research Report",
    title: "4 critical actions to take now to strengthen your cyber defenses",
    image: "https://rawariafashion.com/wp-content/uploads/2023/12/DSC05960-1-600x900.jpg",
    content: "Learn about the critical actions organizations should take to improve cyber defenses and avoid vulnerabilities.",
  },
  {
    type: "Case Study",
    title: "Belden leaps forward to the edge of platforms",
    image: "https://rawariafashion.com/wp-content/uploads/2024/07/109-600x900.jpg",
    content: "Case study on Belden's leap to advanced platform technology in the digital landscape.",
  },
  {
    type: "Research Report",
    title: "Trying to scale AI? You're going to need to think big. And act bigger.",
    image: "https://rawariafashion.com/wp-content/uploads/2024/07/84-600x900.jpg",
    content: "Scaling AI requires a shift in mindset. Learn how businesses can scale AI effectively with larger ambitions.",
  },
  {
    type: "Research Report",
    title: "Learning, reinvented: Who's teaching who?",
    image: "https://rawariafashion.com/wp-content/uploads/2024/07/63-600x900.jpg",
    content: "Research on modern teaching methods and the evolution of education.",
  },
  {
    type: "Case Study",
    title: "Noli uses AI to beat the beauty jungle and find your perfect match",
    image: "https://rawariafashion.com/wp-content/uploads/2023/12/DSC05960-1-600x900.jpg",
    content: "Case study about using AI to personalize beauty products for consumers.",
  },
  {
    type: "Research Report",
    title: "AI Reckoning: What’s next for Europe?",
    image: "https://rawariafashion.com/wp-content/uploads/2024/07/109-600x900.jpg",
    content: "Research report about the future of AI in Europe.",
  },
  {
    type: "Case Study",
    title: "Redefining Vodafone's customer experience with AWS",
    image: "https://rawariafashion.com/wp-content/uploads/2024/07/84-600x900.jpg",
    content: "Vodafone's collaboration with AWS to enhance customer experience.",
  },
];

export default function Products() {
  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-10 text-center">Our Research & Case Studies</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="relative bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer h-180"
            style={{
              backgroundImage: `url(${section.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="p-4 absolute inset-0 flex flex-col justify-between items-start z-10">
              <h2 className="text-lg font-semibold text-white">{section.title}</h2>
              <p className="text-sm text-gray-200">{section.type}</p>
            </div>

            {/* Overlay on hover */}
            <motion.div
              initial={{ opacity: 0 , x:200}}
              whileHover={{ opacity: 1 , x:0}}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 bg-black/70 z-10 bg-opacity-50 text-white p-6 flex flex-col justify-center items-center text-center"
            >
              <p className="mb-4 text-lg">{section.content}</p>
              <div className="flex gap-3">
                <button className="text-white text-glow-white font-black text-2xl hover:underline border p-2 rounded">
               Add Cart
              </button>
              <button className="text-white text-glow-white font-black text-2xl hover:underline border p-2 rounded">
                Buy Now
              </button>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
