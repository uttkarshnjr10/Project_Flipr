import React from 'react';
import ProjectCard from './components/ProjectCard';

const fallbackProjects = [
  {
    id: 1,
    category: 'Consultation',
    name: 'Project Name · Location',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4',
  },
  {
    id: 2,
    category: 'Design',
    name: 'Project Name · Location',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
  },
  {
    id: 3,
    category: 'Marketing & Design',
    name: 'Project Name · Location',
    image: 'https://images.unsplash.com/photo-1600585154154-712f75a3c2e1',
  },
  {
    id: 4,
    category: 'Consultation & Marketing',
    name: 'Project Name · Location',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
  },
  {
    id: 5,
    category: 'Consultation',
    name: 'Project Name · Location',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
  },
];

const ProjectsSection = ({ projects = [] }) => {
  const data = projects.length > 0 ? projects : fallbackProjects;

  return (
    <section className="relative py-24 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
            Our Projects
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We know what buyers are looking for and suggest projects that
            will bring clients top dollar for the sale of their homes.
          </p>
        </div>

        {/* Horizontal Cards */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {data.map((project, index) => (
            <ProjectCard key={project._id || project.id || index} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
