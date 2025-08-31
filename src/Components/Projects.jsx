import { useState } from "react";
import project1 from '../assets/project1.png'
import project2 from '../assets/project2.png'
import project3 from '../assets/project3.png'
import project4 from '../assets/project4.png'
import project5 from '../assets/project5.png'
import project6 from '../assets/project6.png'

const Project = () => {
  const [activeTab, setActiveTab] = useState("all");

  const projects = [
    { id: 1, image: project1, title: "Floride Chemicals", type: "Factory" },
    { id: 2, image: project2, title: "Floride Chemicals", type: "Factory" },
    { id: 3, image: project3, title: "Floride Chemicals", type: "Factory" },
    { id: 4, image: project4, title: "Floride Chemicals", type: "Factory" },
    { id: 5, image: project5, title: "Floride Chemicals", type: "Factory" },
    { id: 6, image: project6, title: "Floride Chemicals", type: "Factory" },
  ];

  const getFilteredProjects = () => {
    return projects;
  };

  return (
    <section className="py-16 px-10">
      <div className="container mx-auto px-4">
       
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between">
            <div className="md:w-1/2 mb-6 md:mb-0">
              <div className="relative inline-block">
                <h2 className="text-4xl font-bold relative z-10">Our Projects</h2>
              
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="flex space-x-4">
                {[
                  { id: "all", label: "Show all" },
                  { id: "interior", label: "Interior" },
                  { id: "recent", label: "Recent" },
                  { id: "big-building", label: "Big building" },
                  { id: "park", label: "Park" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-md font-medium ${
                      activeTab === tab.id
                        ? " text-orange-600"
                        : "text-gray-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

  
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getFilteredProjects().map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-lg shadow-lg"
            >
          
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />

            
              <div className="absolute bottom-0 left-0 right-0 bg-white text-black p-4 flex justify-between items-center transition-all duration-500 group-hover:bg-blue-900 group-hover:text-white">
                <div>
                  <h4 className="text-lg font-semibold transition-colors duration-500">
                    {project.title}
                  </h4>
                  <p className="text-sm transition-colors duration-500">
                    {project.type}
                  </p>
                </div>

                <a
                  href="project_details.html"
                  className="opacity-0 group-hover:opacity-100 bg-orange-500 w-8 h-8 flex items-center justify-center rounded-sm text-white font-bold text-lg transition-opacity duration-500"
                >
                  +
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
