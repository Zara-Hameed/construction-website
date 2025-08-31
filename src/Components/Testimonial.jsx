import React from "react";

const Testimonial = () => {
  return (
    <section className="bg-[#0c2d62] py-20 relative">
      <div className="container mx-auto px-6">
        
        <div className="relative mb-16">
         
          <span className="absolute text-[80px] md:text-[120px] font-extrabold uppercase text-transparent stroke-text2 opacity-20">
            Feedback
          </span>
     
          <h2 className="relative text-4xl md:text-5xl font-extrabold uppercase text-white">
            Testimonial
          </h2>
        </div>

   
        <div className="max-w-4xl mx-auto">
          <div className="bg-transparent text-white">
     
            <div className="mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="86px"
                height="63px"
              >
                <path
                  fillRule="evenodd"
                  strokeWidth="1px"
                  stroke="rgb(255, 95, 19)"
                  fillOpacity="0"
                  fill="rgb(0, 0, 0)"
                  d="M82.623,59.861 L48.661,59.861 L48.661,25.988 L59.982,3.406 L76.963,3.406 L65.642,25.988 L82.623,25.988 L82.623,59.861 ZM3.377,25.988 L14.698,3.406 L31.679,3.406 L20.358,25.988 L37.340,25.988 L37.340,59.861 L3.377,59.861 L3.377,25.988 Z"
                />
              </svg>
            </div>

         
            <p className="text-gray-200 leading-relaxed mb-10">
              Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate
              velit esscillumlore eu quife nrulla parihatur. Excghcepteur
              sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt
              mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim
              laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit
              esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.
            </p>

       
            <div className="border-l-2 border-orange-500 pl-4">
              <span className="block font-semibold text-white">Jessya Inn</span>
              <p className="text-gray-300 text-sm">Co Founder</p>
            </div>
          </div>
        </div>

      
        <div className="absolute bottom-10 right-10 flex gap-4">
          <button className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center text-white hover:bg-orange-500 transition">
            &lt;
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center text-white hover:bg-orange-500 transition">
            &gt;
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
