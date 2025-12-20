import React from 'react';

const ProjectsGrid = ({ projects, loading }) => {
  // Skeleton Loader (Bonus UI Polish)
  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-5 gap-6">
          {[1,2,3,4,5].map(i => <div key={i} className="h-64 bg-gray-200 animate-pulse rounded"></div>)}
        </div>
      </section>
    );
  }

  // Fallback if DB is empty
  const displayData = projects.length > 0 ? projects : [];

  return (
    <section id="projects" className="relative bg-white py-20">
       {/* Background Decoration (Blue Curve) */}
       <div className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none z-0">
          <svg className="absolute bottom-0 left-0 w-full h-full text-blue-50 opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,100 Q50,50 0,0" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Our Projects</h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
                We know what buyers are looking for and suggest projects that will bring 
                clients top dollar for the sale of their homes.
            </p>
        </div>

        {displayData.length === 0 ? (
           <p className="text-center text-gray-400">No projects added yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {displayData.map((project, index) => (
                  <div key={project._id || index} className="flex flex-col bg-white rounded-lg group">
                      <div className="h-40 w-full rounded-md overflow-hidden mb-5 shadow-sm bg-gray-100">
                          <img 
                              src={project.image} 
                              alt={project.name} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          />
                      </div>
                      <div className="flex flex-col flex-grow">
                          <h3 className="text-blue-700 font-bold text-sm mb-2">{project.name}</h3>
                          <p className="text-gray-400 text-xs mb-5 line-clamp-2">{project.description}</p>
                          <div className="mt-auto">
                              <button className="w-full bg-[#F97316] hover:bg-orange-600 text-white text-[10px] font-bold uppercase py-2.5 rounded shadow-sm transition-colors cursor-default">
                                  READ MORE
                              </button>
                          </div>
                      </div>
                  </div>
              ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsGrid;