// import React, { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function Hero_section() {
//   const images = [
//     {
//       src: "https://rawariafashion.com/wp-content/uploads/2023/12/yash1-rawaria.png",
//       text: "Embrace Luxury",
//       color: "#f6d6d6",
//       from: { x: -500, y: 500, rotation: -45 }, // bottom-left
//     },
//     {
//       src: "https://rawariafashion.com/wp-content/uploads/2023/12/nancy.png",
//       text: "Redefine Elegance",
//       color: "#d6f6e0",
//       from: { x: -500, y: -500, rotation: 45 }, // top-left
//     },
//     {
//       src: "https://rawariafashion.com/wp-content/uploads/2024/07/23-copy-23-1.png",
//       text: "Step Into Style",
//       color: "#d6e4f6",
//       from: { x: 500, y: -500, rotation: -60 }, // top-right
//     },
//     {
//       src: "https://rawariafashion.com/wp-content/uploads/2024/07/23-copy-23-1.png",
//       text: "Shine Everywhere",
//       color: "#f6f3d6",
//       from: { x: 500, y: 500, rotation: 60 }, // bottom-right
//     },
//   ];

//   const heroRef = useRef(null);
//   const textRef = useRef(null);
//   const imageRefs = useRef([]);
//   const bgRef = useRef(null);

//   useEffect(() => {
//     const sections = imageRefs.current;

//     // Set initial positions and rotation
//     sections.forEach((img, i) => {
//       gsap.set(img, {
//         ...images[i].from,
//         opacity: 0,
//         scale: 0.8,
//       });
//     });

//     // Scroll-triggered timeline
//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: heroRef.current,
//         start: "top top",
//         end: "+=3000",
//         scrub: 1.2,
//         pin: true,
//         anticipatePin: 1,
//       },
//     });

//     sections.forEach((img, i) => {
//       tl.to(
//         bgRef.current,
//         { backgroundColor: images[i].color, duration: 1.2 },
//         i
//       )
//         .to(
//           img,
//           {
//             x: 0,
//             y: 0,
//             scale: 1,
//             opacity: 1,
//             rotation: 0,
//             duration: 1.5,
//             ease: "power3.out",
//           },
//           i
//         )
//         .to(
//           img,
//           {
//             opacity: 0,   // Hide after reaching center
//             scale: 1.2,   // Slight scale effect on exit
//             duration: 1,
//             ease: "power2.inOut",
//           },
//           i + 0.8 // slightly after the entrance animation
//         )
//         .to(
//           textRef.current,
//           { textContent: images[i].text, duration: 0 },
//           i
//         );
//     });

//     return () => {
//       ScrollTrigger.getAll().forEach((st) => st.kill());
//       tl.kill();
//     };
//   }, []);

//   return (
//     <div
//       ref={heroRef}
//       className="h-screen w-full relative flex items-center justify-center text-center px-4 overflow-hidden"
//       style={{backgroundImage:"url()"}}
//     >
//       {/* Background */}
//       <div
//         ref={bgRef}
//         className="absolute inset-0 transition-colors duration-1000"
//         style={{ backgroundColor: images[0].color }}
//       ></div>

//       <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-screen-xl">
//         {/* Centered Text */}
//         <h1
//           ref={textRef}
//           className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-shadow-lg mb-10 z-30"
//         >
//           {images[0].text}
//         </h1>

//         {/* Image Stack */}
//         {images.map((item, i) => (
//           <img
//             key={i}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={item.src}
//             alt={`Hero ${i}`}
//             className="absolute object-contain w-[60vw] h-[40vh] sm:w-[50vw] sm:h-[45vh] md:w-[40vw] md:h-[55vh] lg:w-[30vw] lg:h-[60vh]"
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState, useRef } from "react";
// import { gsap } from "gsap";

// function Hero_section() {
//   const images = [
//     "https://rawariafashion.com/wp-content/uploads/2023/12/yash1-rawaria.png",
//     "https://rawariafashion.com/wp-content/uploads/2023/12/nancy.png",
//     "https://rawariafashion.com/wp-content/uploads/2024/07/23-copy-23-1.png"
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const heroRef = useRef(null);
//   const headingRef = useRef();

//   // Heading animation
//   useEffect(() => {
//     gsap.fromTo(
//       headingRef.current,
//       { y: -100, opacity: 0 },
//       { y: 0, opacity: 1, duration: 2, ease: "power3.out" }
//     );
//   }, []);

//   // Hero image animation
//   useEffect(() => {
//     const interval = setInterval(() => {
//       // Animate out current image (move left + fade out)
//       gsap.to(heroRef.current, {
//         x: -100,
//         opacity: 0,
//         scale: 1.1,
//         duration: 0.6,
//         ease: "power2.inOut",
//         onComplete: () => {
//           // Update image index
//           setCurrentIndex((prev) => (prev + 1) % images.length);
//           // Animate new image in (from right + fade in)
//           gsap.fromTo(
//             heroRef.current,
//             { x: 100, opacity: 0, scale: 1.1 },
//             { x: 0, opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }
//           );
//         },
//       });
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [images.length]);

//   return (
//     <div
//       className="h-screen w-full bg-cover bg-center relative flex items-center justify-center text-center px-4"
//       style={{
//         backgroundImage:
//           "url()",
//       }}
//     >
//       <div className="absolute inset-0  bg-opacity-40 z-0" />

//       <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-screen-xl">
//         <h1
//           ref={headingRef}
//           className="text-black text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-10 text-glow-black"
//         >
//           Embrace Luxury
//         </h1>

//         {/* Hero image box with movement */}
//         <div
//           ref={heroRef}
//           className="rounded-full border-4 border-black overflow-hidden w-[60vw] h-[40vh] sm:w-[50vw] sm:h-[45vh] md:w-[40vw] md:h-[50vh] lg:w-[30vw] lg:h-[55vh] flex items-center justify-center"
//         >
//           <img
//             src={images[currentIndex]}
//             alt="Hero"
//             className="object-contain w-full h-full"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Hero_section;



// import React from 'react'

// function Hero_section() {
//   return (
//     <div className='w-full h-screen'>
//       <h1 className='text-5xl flex justify-center content-center '>Get Offers 50% Off</h1>
//     </div>
//   )
// }

// export default Hero_section
