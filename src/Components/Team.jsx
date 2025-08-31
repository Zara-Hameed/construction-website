import React from "react";
import team1 from "../assets/team1.png.webp";
import team2 from "../assets/team2.png.webp";
import team3 from "../assets/team3.png.webp";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Ethan Welch",
      role: "UX Designer",
      image: team1,
    },
    {
      id: 2,
      name: "Ethan Welch",
      role: "UX Designer",
      image: team2,
    },
    {
      id: 3,
      name: "Ethan Welch",
      role: "UX Designer",
      image: team3,
    },
  ];

  return (
    <section className="team-area py-16 relative">
      <div className="container mx-auto px-4">
      
        <div className="relative mb-14">
          
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-outline opacity-10 uppercase text-[18vw] leading-none pointer-events-none select-none">
            Experts
          </span>

         
          <h2 className="relative z-10 text-4xl md:text-5xl font-extrabold text-[#0A0F2C] uppercase tracking-tight">
            Our Team
          </h2>
        </div>

  
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white"
            >
           
              <div className="overflow-hidden relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-5">
                <div className="flex items-center gap-3">
                  <span className="inline-block h-[2px] w-12 bg-orange-500" />
                  <span className="text-orange-500 text-sm font-semibold uppercase">
                    {member.role}
                  </span>
                </div>

                <h3
                  className="mt-3 text-[24px] md:text-[26px] font-extrabold text-[#0A0F2C] transition-all duration-300 group-hover:-translate-y-1"
                >
                  {member.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
