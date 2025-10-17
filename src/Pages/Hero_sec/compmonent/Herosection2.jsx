import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import divaliimg  from "../../../assets/Divali.jpg"

gsap.registerPlugin(ScrollTrigger);

export default function HeroDynamicTheme() {
  const containerRef = useRef(null);
  const imageRefs = useRef([]);
  const textRefs = useRef([]);
  const bgRefs = useRef([]);

  const items = [
    {
      src: "https://rawariafashion.com/wp-content/uploads/2023/12/yash1-rawaria.png",
      text: "NUPTSE JACKET",
      desc: "Built for mountain and city life. Relaxed fit with an iconic silhouette.",
      price: "299.00 $",
      align: "left",
      boxBg: "bg-black/20",
    },
    {
      src: "https://rawariafashion.com/wp-content/uploads/2023/12/nancy.png",
      text: "RETRO STYLE",
      desc: "Classic puff jacket, perfect for winter adventures and everyday wear.",
      price: "279.00 $",
      align: "right",
      boxBg: "bg-black/30",
    },
    {
      src: "https://rawariafashion.com/wp-content/uploads/2024/07/23-copy-23-1.png",
      text: "WINTER EDITION",
      desc: "Keep warm in extreme cold with premium insulation and design.",
      price: "319.00 $",
      align: "left",
      boxBg: "bg-black/40",
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      items.forEach((_, i) => {
        const img = imageRefs.current[i];
        const txt = textRefs.current[i];
        const bg = bgRefs.current[i];

        gsap.set([img, txt], { opacity: 0, x: items[i].align === "left" ? -100 : 100 });
        gsap.set(bg, { opacity: 0.1, scale: 1.1, filter: "blur(20px)" });

        ScrollTrigger.create({
          trigger: txt,
          start: "top 80%",
          end: "bottom 50%",
          onEnter: () => {
            gsap.to(bg, { opacity: 0.4, scale: 1, filter: "blur(0px)", duration: 1.2 });
            gsap.to([img, txt], { opacity: 1, x: 0, duration: 1, ease: "power3.out", stagger: 0.2 });
          },
          onLeaveBack: () => {
            gsap.to([img, txt], { opacity: 0, x: items[i].align === "left" ? -100 : 100, duration: 0.8 });
            gsap.to(bg, { opacity: 0.1, scale: 1.1, filter: "blur(20px)", duration: 0.8 });
          },
        });
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {items.map((item, i) => (
        <section
          key={i}
          className={`h-screen flex items-center justify-center relative bg-white`}
        >
          {/* Background Blur */}
          <img
            ref={(el) => (bgRefs.current[i] = el)}
            src={item.src}
            alt="blur bg"
            className="absolute w-[400px] opacity-10 blur-3xl object-contain"
          />

          {/* Main Box */}
          <div
            className={`relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 max-w-5xl w-[90%] mx-auto rounded-3xl shadow-2xl p-10 ${
              item.align === "right" ? "md:flex-row-reverse" : ""
            } ${item.boxBg} border border-white/20 backdrop-blur-md`}
          >
            {/* Text Section */}
            <div
              ref={(el) => (textRefs.current[i] = el)}
              className="flex-1 text-center md:text-left text-white"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bbh-sans-bartle-regular  bungee-spice-regular ">{item.text}</h1>
              <p className="text-lg mb-4">{item.desc}</p>
              <p className="text-2xl font-semibold">{item.price}</p>
            </div>

            {/* Image */}
            <img
              ref={(el) => (imageRefs.current[i] = el)}
              src={item.src}
              alt={item.text}
              className="w-[250px] md:w-[350px] object-contain drop-shadow-2xl"
            />
          </div>
        </section>
      ))}
    </div>
  );
}
