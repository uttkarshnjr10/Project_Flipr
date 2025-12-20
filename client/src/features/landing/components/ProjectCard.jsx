import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="min-w-[260px] md:min-w-[300px] bg-white rounded-2xl shadow-lg border border-blue-100 snap-center flex flex-col overflow-hidden">

      {/* Image */}
      <div className="h-[180px] overflow-hidden">
        <img
          src={project.image}
          alt={project.category}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-blue-700 mb-2">
          {project.category}
        </h3>
        <p className="text-gray-500 text-sm mb-6">
          {project.name}
        </p>

        <button className="mt-auto bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-2 rounded-lg transition">
          SEE MORE
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
