// import React, { useEffect } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import Lenis from "@studio-freight/lenis";

// export default function Mid_com() {
//   // Initialize Lenis (smooth scroll)
//   useEffect(() => {
//     const lenis = new Lenis({ duration: 2, smooth: true }); // slower scroll at bottom
//     function raf(time) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);
//     return () => lenis.destroy();
//   }, []);

//   const { scrollYProgress } = useScroll();
//   const y1 = useTransform(scrollYProgress, [0, 0.3], ["0%", "0%"]);
//   const y2 = useTransform(scrollYProgress, [0.3, 0.6], ["100%", "0%"]);
//   const y3 = useTransform(scrollYProgress, [0.6, 1], ["100%", "0%"]);

//   const data = [
//     {
//       text: "This is Box 1 Text",
//       img: "https://rawariafashion.com/wp-content/uploads/2023/12/yash1-rawaria.png",
//     },
//     {
//       text: "This is Box 2 Text",
//       img: "https://rawariafashion.com/wp-content/uploads/2023/12/nancy.png",
//     },
//     {
//       text: "This is Box 3 Text",
//       img: "https://rawariafashion.com/wp-content/uploads/2024/07/23-copy-23-1.png",
//     },
//   ];

//   return (
//     <div className="relative h-[400vh] overflow-hidden ">
//       {/* Box 1 */}
//       <motion.div
//         style={{ y: y1 }}
//         className="absolute top-0 w-full h-screen flex bg-white "
//       >
//         {/* Left Text */}
//         {/* Right Image */}
//         <div className="w-1/2 flex items-center justify-center">
//           <img src={data[0].img} alt="img1" className="object-contain w-full h-full" />
//         </div>
//         <div className="w-1/2 flex items-center justify-center px-10">
//           <h1 className="text-4xl font-bold ">{data[0].text}</h1>
//         </div>
//       </motion.div>

//       {/* Box 2 */}
//       <motion.div
//         style={{ y: y2 }}
//         className="absolute z-1 top-0 w-full h-screen flex bg-white "
//       >
//         <div className="w-1/2 flex items-center justify-center px-10">
//           <h1 className="text-4xl font-bold ">{data[1].text}</h1>
//         </div>
//         <div className="w-1/2 flex items-center justify-center">
//           <img src={data[1].img} alt="img2" className="object-contain w-full h-full" />
//         </div>
//       </motion.div>

//       {/* Box 3 */}
//       <motion.div
//         style={{ y: y3 }}
//         className="absolute top-0 w-full h-screen flex bg-white"
//       >
//         <div className="w-1/2 flex items-center justify-center">
//           <img src={data[2].img} alt="img3" className="object-contain w-full h-full" />
//         </div>
//         <div className="w-1/2 flex items-center justify-center px-10">
//           <h1 className="text-4xl font-bold ">{data[2].text}</h1>
//         </div>
//       </motion.div>
//     </div>
//   );
// }
