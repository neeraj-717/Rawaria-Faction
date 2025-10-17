import React, { useRef, useLayoutEffect, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Divali from '../../../assets/Divali.jpg'
import divali2 from '../../../assets/divali2.jpg'

gsap.registerPlugin(ScrollTrigger);

export default function HeroFullBGOffer() {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const imgRef = useRef(null);
    const bgRef = useRef(null);

    // Background images
    const backgrounds = [
        "https://rawariafashion.com/wp-content/uploads/2023/12/yash1-rawaria.png",
        "https://rawariafashion.com/wp-content/uploads/2023/12/nancy.png",
        "https://rawariafashion.com/wp-content/uploads/2024/07/23-copy-23-1.png",
    ];

    const [bgIndex, setBgIndex] = useState(0);

    // Auto-change background every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % backgrounds.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set([textRef.current, imgRef.current], { opacity: 0, y: 50 });
            gsap.set(bgRef.current, { opacity: 0.3, scale: 1.1, filter: "blur(10px)" });

            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top center",
                end: "bottom center",
                onEnter: () => {
                    gsap.to(bgRef.current, { opacity: 0.5, scale: 1, filter: "blur(0px)", duration: 1.2 });
                    gsap.to([textRef.current, imgRef.current], {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: "power3.out",
                        stagger: 0.3,
                    });
                },
            });
        }, containerRef);
        gsap.to(bgRef.current, {
            opacity: 0.5,
            scale: 1,
            duration: 1,
            ease: "power1.out",
            repeat: -1, // infinite auto slider
            yoyo: true
        });


        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-white bg-cover "
        // style={{ backgroundImage: `url(${divali2})` }}

        >
            {/* Background Slider */}
            {/* <img
        ref={bgRef}
        // src={Divali}
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-contain transition-opacity duration-1000"
      /> */}

            {/* Offer Badge */}
            <div className="absolute top-10 left-10 bg-red-600 text-white px-5 py-2 rounded-full font-bold shadow-lg z-20 animate-pulse">
                30% OFF
            </div>

            {/* Content Box */}
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 max-w-10/12 w-[90%] h-[80vh] p-10 bg-black/20 border border-white/20 backdrop-blur-md rounded-3xl shadow-2xl">
                {/* Text */}
                <div
                    ref={textRef}
                    className="flex-1 text-center md:text-left text-white text-glow-black"
                >
                    <h1 className="text-6xl font-bold mb-4    ">
                        NUPTSE JACKET
                    </h1>
                    <p className="text-2xl italic md:text-xl mb-4 bbh-sans-bogle-regular tracking-wider">
                        Built for mountain and city life. Relaxed fit with an iconic silhouette.
                    </p>
                    <button className="border border-black text-black py-5 text-2xl px-9 font-bold hover:scale-105  hover:bg-white hover:text-black transition-all">
                        SHOP NOW
                    </button>
                </div>


                {/* Main Image */}
                <img
                    ref={imgRef}
                    src={backgrounds[bgIndex]}
                    alt="Jacket"
                    className="w-[250px] md:w-[350px] object-contain drop-shadow-2xl transition-all duration-1000"
                />
            </div>

            <h1 className="text-[100px] bbh-sans-bartle-regular  bungee-spice-regular absolute z-50 bottom-30 ">rawaria fashion </h1>
        </section>
    );
}
