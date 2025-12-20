import React from 'react';
import { usePublicData } from '../hooks/usePublicData';
import Navbar from '../components/layout/Navbar';
import Hero from '../features/landing/Hero';
import WhyChooseUs from '../features/landing/WhyChooseUs';
import AboutUs from '../features/landing/AboutUs';
import ProjectsGrid from '../features/landing/ProjectsGrid';
import Testimonials from '../features/landing/Testimonials';
import NewsletterCTA from '../features/landing/NewsletterCTA';

const LandingPage = () => {
  const { projects, clients, loading } = usePublicData();

  return (
    <div className="font-sans text-gray-800 bg-white">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <AboutUs />
      <ProjectsGrid projects={projects} loading={loading} />
      <Testimonials clients={clients} loading={loading} />
      <NewsletterCTA />
    </div>
  );
};

export default LandingPage;