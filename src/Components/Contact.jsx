import React, { useEffect, useState } from "react";
import sectionBg2 from "../assets/section-bg2.jpg";
import sectionBg3 from "../assets/section-bg3.jpg";

const Counter = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const stepTime = Math.abs(Math.floor(duration / target));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === target) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}</span>;
};

const ContactSection = () => {
  return (
    <>
  
      <section
        className="relative bg-cover bg-center py-24"
        style={{ backgroundImage: `url(${sectionBg2})` }}
      >
        <div className="container mx-auto p-12">
          <div className="relative mb-12 text-center">
            <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-9xl md:text-8xl font-bold uppercase text-outline">
              Lat`s Chat
            </span>
            <h2 className="relative text-4xl md:text-5xl font-extrabold text-white uppercase z-10">
              Let’s Talk With Us
            </h2>
          </div>
          <p className="text-white max-w-3xl mx-auto mb-6 leading-relaxed text-center">
            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate
            velit esscillumlore eu quife nrulla parihatur. Excghcepteur
            sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt
            mollitemnth incididbnt ut;o5tu layjobore mofllit anim.
          </p>
          <div className="flex justify-center">
            <a
              href="#"
              className="inline-block bg-white text-blue-900 font-semibold px-6 py-2 uppercase shadow hover:bg-gray-200 transition"
            >
              Read More
            </a>
          </div>
        </div>

    
        <div
          className="absolute left-1/2 transform -translate-x-1/2 bottom-[-80px] w-[70vw] bg-orange-600 bg-cover bg-center shadow-xl"
          style={{ backgroundImage: `url(${sectionBg3})` }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 text-center text-white py-10 px-6 gap-8">
            <div>
              <div className="text-4xl font-extrabold">
                <Counter target={34} />
              </div>
              <p className="uppercase text-sm">Machinery</p>
              <h5 className="text-xl font-semibold">Tools</h5>
            </div>
            <div>
              <div className="text-4xl font-extrabold">
                <Counter target={76} />
              </div>
              <p className="uppercase text-sm">Workers</p>
              <h5 className="text-xl font-semibold">Experts</h5>
            </div>
            <div>
              <div className="text-4xl font-extrabold">
                <Counter target={8} />
              </div>
              <p className="uppercase text-sm">Years</p>
              <h5 className="text-xl font-semibold">Experience</h5>
            </div>
          </div>
        </div>
      </section>

    
      <div className="h-40"></div>
    </>
  );
};

export default ContactSection;
