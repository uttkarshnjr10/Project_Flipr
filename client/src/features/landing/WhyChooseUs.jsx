import React from 'react';
import { Home, Paintbrush, CircleDollarSign, ChevronRight } from 'lucide-react';
import OrbitImages from './components/OrbitImages';
import FeatureCard from './components/FeatureCard';
import SectionHeading from '../../components/ui/SectionHeading';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Home,
      title: "Potential ROI",
      description: "Our strategic consulting helps enhance your investment property’s returns, ensuring you sell at least 2× your initial investment."
    },
    {
      icon: Paintbrush,
      title: "Design",
      description: "Our interior design services enhance property appeal, guiding buyers with modern, attractive spaces."
    },
    {
      icon: CircleDollarSign,
      title: "Marketing",
      description: "Strategic marketing campaigns promote your property and reach the right buyers with wide exposure."
    }
  ];

  return (
    <section className="relative bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ================= TOP SECTION ================= */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-32 gap-12">
          
          {/* Left: Text Content */}
          <div className="lg:w-1/2">
            <SectionHeading 
              title="Not Your Average Realtor"
              subtitle={
                <>
                  Real Trust is your go-to for real property success!
                  <br />
                  We blend consulting, design, and effective marketing to get
                  homeowners top dollar in no time.
                </>
              }
            />
          </div>

          {/* Right: The Orbiting Images (Now Fixed) */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
            <OrbitImages />
          </div>
        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div>
           {/* Section Title */}
           <SectionHeading title="Why Choose Us?" center className="mb-20" />

           {/* Features Grid */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
             {/* Dashed Connector Line (Hidden on mobile) */}
             <div className="hidden md:block absolute top-12 left-[15%] right-[15%] border-t-2 border-dashed border-gray-200 -z-10" />

             {features.map((feature, index) => (
               <FeatureCard key={index} {...feature} />
             ))}
           </div>

           {/* Bottom Arrow */}
           <div className="flex justify-end mt-16 pr-4">
             <ChevronRight className="text-orange-500 w-10 h-10 cursor-pointer hover:scale-110 transition-transform" />
           </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;