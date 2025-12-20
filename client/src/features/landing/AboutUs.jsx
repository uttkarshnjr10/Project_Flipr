import React from 'react';
import SectionHeading from '../../components/ui/SectionHeading';
import Button from '../../components/ui/Button';
import AboutBackground from './components/AboutBackground';
import AboutCollage from './components/AboutCollage';

const AboutUs = () => {
  return (
    <section className="relative bg-white py-24 overflow-hidden min-h-screen flex flex-col justify-center">
      
      {/* 1. Background Watermarks */}
      <AboutBackground />

      {/* 2. Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Image Collage */}
        <AboutCollage />

        {/* Text Content */}
        <div className="text-center max-w-3xl mx-auto mt-8">
            <SectionHeading 
                title="About Us" 
                center 
                className="mb-8"
            />

            <p className="text-gray-500 text-sm leading-7 mb-10 px-4">
                Fifteen years of experience in real estate, excellent customer service and a 
                commitment to work hard, listen and follow through. We provide quality service to 
                build relationships with clients and more importantly, maintain those relationships 
                by communicating effectively.
            </p>

            <Button variant="outline">
                Learn More
            </Button>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;