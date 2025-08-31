import React from "react";
import heroImg from "../assets/h1_hero.jpg.webp"; 
const HeroSlider = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
    
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10"></div>
      </div>

    
      <div className="relative container mx-auto h-full flex items-center z-20 px-6">
        <div className="text-left">
         
          <div className="mb-6 relative">
            <span className="uppercase tracking-widest text-xs md:text-sm font-semibold text-white relative before:absolute before:left-[-35px] before:top-1/2 before:-translate-y-1/2 before:w-7 before:h-[2px] before:bg-orange-500">
              Hand Car Wash and Detailing Service
            </span>
          </div>

          
          <h1 className="text-[70px] md:text-[120px] font-extrabold uppercase leading-none text-orange-600 drop-shadow-md">
            Advanced
          </h1>

          
          <div className="relative leading-none">
      
            <h2 className="absolute top-0 left-0 text-[70px] md:text-[120px] font-extrabold uppercase text-transparent stroke-text">
              Construction
            </h2>
         
            <h2 className="text-[70px] md:text-[120px] font-extrabold uppercase text-orange-600 mix-blend-overlay">
              Construction
            </h2>
          </div>

        
          <div className="mt-12 relative">
            <a
              href="/services.html"
              className="relative uppercase font-semibold text-xs md:text-sm tracking-wider text-white before:absolute before:left-[-35px] before:top-1/2 before:-translate-y-1/2 before:w-7 before:h-[2px] before:bg-orange-500"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
