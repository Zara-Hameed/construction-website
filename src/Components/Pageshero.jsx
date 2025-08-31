import React from "react";

const PagesHero = ({ 
  title , 
  bgImage, 
  breadcrumbs = [] 
}) => {
  return (
    <section
      className="relative w-full h-[70vh] bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
    
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c2340]/90 to-[#0c2340]/70"></div>

   
      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-start">
     
          <h2 className="text-5xl md:text-6xl font-extrabold text-white uppercase mb-4">
            {title}
          </h2>

          {breadcrumbs.length > 0 && (
            <nav aria-label="breadcrumb">
              <ol className="flex space-x-2 text-sm font-medium">
                {breadcrumbs.map((crumb, index) => (
                  <li key={index} className="flex space-x-2 items-center">
                    {crumb.href ? (
                      <a
                        href={crumb.href}
                        className="text-orange-500 hover:underline uppercase tracking-wide"
                      >
                        {crumb.label}
                      </a>
                    ) : (
                      <span className="text-orange-500 uppercase tracking-wide">
                        {crumb.label}
                      </span>
                    )}
                    {index < breadcrumbs.length - 1 && (
                      <span className="text-orange-500">/</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

        
          <div className="w-16 h-[2px] bg-orange-500 mt-4"></div>
        </div>
      </div>
    </section>
  );
};

export default PagesHero;
