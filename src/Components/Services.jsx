import React from "react";
import { Plus } from "lucide-react"; // icon replacement

// Example images (replace with your own paths)
import service1 from "../assets/servicess1.png";
import service2 from "../assets/servicess2.png";
import service3 from "../assets/servicess3.png";
import service4 from "../assets/servicess4.png.webp";
import service5 from "../assets/servicess5.png.webp";
import service6 from "../assets/servicess6.png.webp";
const services = [
  {
    id: 1,
    title: "Engineering techniques & implementation",
    img: service1,
    link: "/services_details",
  },
  {
    id: 2,
    title: "Engineering techniques & implementation",
    img: service2,
    link: "/services_details",
  },
  {
    id: 3,
    title: "Engineering techniques & implementation",
    img: service3,
    link: "/services_details",
  },
    {
    id: 4,
    title: "Engineering techniques & implementation",
    img: service4,
    link: "/services_details",
  },
    {
    id: 5,
    title: "Engineering techniques & implementation",
    img: service5,
    link: "/services_details",
  },
    {
    id: 6,
    title: "Engineering techniques & implementation",
    img: service6,
    link: "/services_details",
  },
];


const ServicesSection = () => {
  return (
    <section className="py-16 px-10 bg-white relative">
      <div className="container mx-auto px-4">
       
        <div className="text-left mb-12 relative">
          <h2 className="text-6xl font-extrabold text-gray-900 uppercase relative z-10">
            Our Services
          </h2>
          <span className="absolute left-1/2 -translate-x-1/2 top-1/2 text-[72px] font-bold text-gray-100 opacity-40 uppercase tracking-wide -z-10">
            Services
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white shadow-md rounded-md overflow-hidden relative group border-b-2 border-orange-600"
            >
         
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h4 className="text-lg font-semibold mb-3">
                  <a href={service.link} className="hover:text-orange-600">
                    {service.title}
                  </a>
                </h4>
                <a
                  href={service.link}
                  className="text-sm font-medium text-black flex items-center gap-2 py-3 "
                >
                  Read More
                  <span className="p-2 hover:bg-orange-600 hover:text-white">
                    <Plus  size={16} />
                    </span> 
                </a>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
