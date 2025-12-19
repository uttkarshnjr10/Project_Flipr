import React, { useEffect, useState } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../utils/constants';

const SectionFour = () => {
  const [projects, setProjects] = useState([]);

  // Fetch logic matched with your backend API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await httpClient.get(ENDPOINTS.PROJECTS);
        // Handle different response structures (data.data or just data)
        const data = response.data.data || response.data;
        if (Array.isArray(data)) {
            setProjects(data);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
      }
    };
    fetchProjects();
  }, []);

  // Fallback Static Data (Matches the reference image exactly if API is empty)
  const dummyProjects = [
    { id: 1, name: "Consultation", description: "Project Name - Location", image: "https://img.freepik.com/free-photo/real-estate-agent-shaking-hands-with-client_23-2147764238.jpg" },
    { id: 2, name: "Design", description: "Project Name - Location", image: "https://img.freepik.com/free-photo/modern-luxury-domestic-room-comfortable-relaxation-generative-ai_188544-12679.jpg" },
    { id: 3, name: "Marketing & Design", description: "Project Name - Location", image: "https://img.freepik.com/free-photo/house-isolated-field_1303-23773.jpg" },
    { id: 4, name: "Consultation & Marketing", description: "Project Name - Location", image: "https://img.freepik.com/free-photo/portrait-happy-male-real-estate-agent-with-sold-sign_23-2147935405.jpg" },
    { id: 5, name: "Consultation", description: "Project Name - Location", image: "https://img.freepik.com/free-photo/woman-receiving-keys-from-real-estate-agent_23-2147764172.jpg" },
  ];

  const displayProjects = projects.length > 0 ? projects : dummyProjects;

  return (
    <section className="relative bg-white py-20 overflow-hidden">
      
      {/* --- BACKGROUND DECORATIONS --- */}
      {/* Bottom Left Curve & Blue Circle */}
      <div className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none z-0">
          <div className="absolute bottom-10 left-10 w-4 h-4 bg-blue-500 rounded-full opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-full h-full border-l border-b border-gray-100 rounded-bl-full opacity-50"></div>
          <svg className="absolute bottom-0 left-0 w-full h-full text-blue-50 opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,100 Q50,50 0,0" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
      </div>

      {/* Orange Dot (floating near bottom left) */}
      <div className="absolute bottom-24 left-48 w-3 h-3 bg-orange-500 rounded-full z-0"></div>

      {/* Faint Grid Right */}
      <div className="absolute bottom-10 right-0 w-32 h-32 opacity-10 pointer-events-none">
          <div className="grid grid-cols-6 gap-2">
             {[...Array(20)].map((_, i) => (
                 <div key={i} className="w-1 h-1 bg-gray-400 rounded-full"></div>
             ))}
          </div>
      </div>


      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Our Projects</h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto leading-relaxed">
                We know what buyers are looking for and suggest projects that will bring 
                clients top dollar for the sale of their homes.
            </p>
        </div>

        {/* 5 Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {displayProjects.map((project, index) => (
                <div key={index} className="flex flex-col bg-white rounded-lg group">
                    
                    {/* Image */}
                    <div className="h-40 w-full rounded-md overflow-hidden mb-5 shadow-sm bg-gray-100">
                        <img 
                            src={project.image} 
                            alt={project.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                    </div>
                    
                    {/* Content */}
                    <div className="flex flex-col flex-grow">
                        <h3 className="text-blue-700 font-bold text-sm mb-2">
                            {project.name}
                        </h3>
                        <p className="text-gray-400 text-xs mb-5">
                            {project.description}
                        </p>
                        
                        {/* Button (Non-functional as requested) */}
                        <div className="mt-auto">
                            <button className="w-full bg-[#F97316] hover:bg-orange-600 text-white text-[10px] font-bold uppercase py-2.5 rounded shadow-sm transition-colors cursor-default">
                                SEE MORE
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};
export default SectionFour;