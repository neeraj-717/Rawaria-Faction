import React, { useEffect, useState } from "react";
import { gsap } from "gsap";

function Womens_in() {
    const [index, setindex] = useState('3')
    const [Togel, settogel] = useState(false)
    const sections = [
        {
            title: "Nuptse Puffer Jacket",
            image: "https://rawariafashion.com/wp-content/uploads/2024/07/63-600x900.jpg",
            price: "₹2999",
        },
        {
            title: "Classic Beige Coat",
            image: "https://rawariafashion.com/wp-content/uploads/2023/12/DSC05960-1-600x900.jpg",
            price: "₹3499",
        },
        {
            title: "Urban Black Hoodie",
            image: "https://rawariafashion.com/wp-content/uploads/2024/07/109-600x900.jpg",
            price: "₹1999",
        },
        {
            title: "Minimal Denim Jacket",
            image: "https://rawariafashion.com/wp-content/uploads/2024/07/84-600x900.jpg",
            price: "₹2599",
        },
        {
            title: "Off-White Sweatshirt",
            image: "https://rawariafashion.com/wp-content/uploads/2023/12/DSC05960-1-600x900.jpg",
            price: "₹1899",
        },
        {
            title: "Streetwear Cargo Set",
            image: "https://rawariafashion.com/wp-content/uploads/2024/07/109-600x900.jpg",
            price: "₹3199",
        },
        ,
        {
            title: "Classic Beige Coat",
            image: "https://rawariafashion.com/wp-content/uploads/2023/12/DSC05960-1-600x900.jpg",
            price: "₹3499",
        },
        {
            title: "Urban Black Hoodie",
            image: "https://rawariafashion.com/wp-content/uploads/2024/07/109-600x900.jpg",
            price: "₹1999",
        },
        {
            title: "Minimal Denim Jacket",
            image: "https://rawariafashion.com/wp-content/uploads/2024/07/84-600x900.jpg",
            price: "₹2599",
        },
        {
            title: "Off-White Sweatshirt",
            image: "https://rawariafashion.com/wp-content/uploads/2023/12/DSC05960-1-600x900.jpg",
            price: "₹1899",
        },
        {
            title: "Streetwear Cargo Set",
            image: "https://rawariafashion.com/wp-content/uploads/2024/07/109-600x900.jpg",
            price: "₹3199",
        },
    ];


    let Explormore = () => {
        if (index == 3) {
            setindex(6)
        } else if (index == 6) {
            setindex(1000)
        } else if (index == 1000) {
            setindex(6)
        }

    }

    let togel = () => {

    }


    return (
        <div className="w-full min-h-screen bg-white text-black">
            {/* === Hero Section === */}
            <div className="h-[30vh] bg-black/30 flex items-center justify-center">
                <h1 className="text-[100px] bbh-sans-bartle-regular  bungee-spice-regular  text-glow-white">EveryThing fashion </h1>

            </div>

            {/* === Product Grid === */}
            <div className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {sections.slice(0, index).map((item, index) => (
                    <div
                        key={index}
                        className="product-card relative  overflow-hidden shadow-lg hover:scale-[1.03] transition-all duration-500 ease-in-out"
                    >
                        {/* Product Image */}
                        <img
                            // onMouseEnter={() => settogel(!Togel  )}
                            src={item.image}
                            alt={item.title}
                            className="w-full h-[500px] object-cover"
                        />




                        <div className="absolute bottom-0 w-full rounded-tr-full  flex flex-col justify-start p-6 text-center  bg-black/60 h-40  text-white">
                            <h2 className="text-2xl font-semibold mb-1">{item.title}</h2>
                            <p className="text-lg mb-4 opacity-80">{item.price}</p>
                            <div className="flex gap-3 w-full justify-center">
                                <button className="bg-white text-black font-medium py-2 px-6  hover:bg-gray-200 transition-all">
                                    Buy Now
                                </button>
                                <button className="border border-white text-white py-2 px-6   hover:bg-white hover:text-black transition-all">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* === Explore More Section === */}
            <div className="text-center pb-16">
                <button onClick={Explormore} className="text-xl font-semibold border-2 border-black px-10 py-3 rounded-full hover:bg-black hover:text-white transition duration-300">
                    {index == 1000 ? "Eals  →" : "Explore More →"}
                </button>
            </div>
        </div>
    );
}

export default Womens_in;
