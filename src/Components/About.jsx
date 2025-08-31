import React from "react";
import about from "../assets/safe_in.png";
const About = () => {
  return (
    <section className="bg-gray-50 py-10">
      <div className="container mx-auto px-10">
        <div className="flex flex-col lg:flex-row items-end gap-10">
         
          <div className="lg:w-1/2 flex flex-col items-start space-y-4">
            <div className="relative">
              <h2 className="text-6xl font-extrabold text-gray-800 relative z-10">
                WHO WE ARE
              </h2>
            </div>
            <div className="space-y-4 mt-2">
              <p className="text-gray-600">
                Mollit anim laborum duis au dolor in voluptcate velit ess cillum
                dolore eu lore dsu quality mollit anim laborumuis au dolor in
                voluptate velit cillu.
              </p>
              <p className="text-gray-600">
                Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re
                voluptate velit esscillumlore eu quife nrulla parihatur.
                Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg
                dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore
                mofllit anim.
              </p>
              <button className="px-6 py-3 bg-orange-500 text-white font-medium rounded hover:bg-orange-600 transition">
                READ MORE
              </button>
            </div>
          </div>

         
          <div className="lg:w-1/2 relative">
            <img src={about} alt="Who we are" className="w-full h-auto " />
            <div className="absolute bottom-0 bg-blue-900 text-white p-6 text-center">
              <div className="text-4xl font-bold">1994</div>
              <div className="text-lg">SINCE</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
