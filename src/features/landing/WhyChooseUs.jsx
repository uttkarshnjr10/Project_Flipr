import React from 'react';
import { Home, Paintbrush, CircleDollarSign, ChevronRight } from 'lucide-react';

const WhyChooseUs = () => {
  return (
    <section className="relative bg-white py-20 overflow-hidden min-h-screen flex flex-col justify-center">
      
      {/* Decorative Background Elements (Subtle Arcs/Dots) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-20 left-10 w-64 h-64 border border-gray-100 rounded-full opacity-50"></div>
         <div className="absolute top-40 right-0 w-[500px] h-[500px] border border-gray-100 rounded-full opacity-50 translate-x-1/2"></div>
         <div className="absolute top-32 left-1/3 w-4 h-4 bg-blue-500 rounded-full opacity-20"></div>
         <div className="absolute top-1/2 left-10 text-gray-50 text-9xl opacity-20 font-black tracking-widest leading-none select-none">
            
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- PART 1: TOP SECTION (Text + 3 Images) --- */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-24 gap-12">
            
            {/* Left Text */}
            <div className="lg:w-1/2 pr-0 lg:pr-12 text-center lg:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
                    Not Your Average Realtor
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                    Real Trust is your go-to for real property success! <br/>
                    We blend consulting, design, and effective marketing to get homeowners top dollar in no time.
                </p>
                {/* Decorative dots nearby text */}
                <div className="hidden lg:block absolute left-0 top-1/3 w-24 h-12 bg-[url('https://www.transparenttextures.com/patterns/dot-pattern.png')] opacity-10"></div>
            </div>

            {/* Right Image Cluster (The 3 Circles) */}
            <div className="lg:w-1/2 relative h-[400px] w-full flex items-center justify-center">
                
                {/* 1. Main Center Image (Man with House Model) */}
                <div className="relative z-20 w-64 h-64 rounded-full border-8 border-white shadow-xl overflow-hidden">
                    <img 
                        src="https://img.freepik.com/free-photo/real-estate-agent-holding-house-model_23-2147764192.jpg" 
                        alt="Realtor" 
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 2. Top Right Image (Couple) */}
                <div className="absolute top-0 right-10 lg:right-4 z-10 w-40 h-40 rounded-full border-4 border-white shadow-lg overflow-hidden">
                    <img 
                        src="https://img.freepik.com/free-photo/happy-couple-getting-keys-new-home_23-2148019572.jpg" 
                        alt="Happy Couple" 
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 3. Bottom Right Image (Man in white shirt) */}
                <div className="absolute bottom-0 right-16 lg:right-12 z-30 w-44 h-44 rounded-full border-4 border-white shadow-lg overflow-hidden">
                    <img 
                        src="https://img.freepik.com/free-photo/young-man-holding-house-cutout_23-2148019623.jpg" 
                        alt="Man with house" 
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Decorative Dots around images */}
                <div className="absolute top-10 left-20 w-6 h-6 bg-blue-600 rounded-full"></div>
                <div className="absolute bottom-20 left-32 w-4 h-4 bg-orange-500 rounded-full"></div>
            </div>
        </div>


        {/* --- PART 2: BOTTOM SECTION (Why Choose Us) --- */}
        <div className="text-center">
            {/* Section Header */}
            <div className="inline-block mb-16">
                 <h2 className="text-3xl font-bold text-blue-600 mb-2">Why Choose Us?</h2>
                 <div className="h-1 w-24 bg-blue-500 mx-auto rounded-full"></div>
            </div>

            {/* 3 Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
                
                {/* Connective Line (Visual only, hidden on mobile) */}
                <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-[1px] border-t-2 border-dashed border-gray-200 -z-10"></div>

                {/* Item 1: Potential ROI */}
                <div className="flex flex-col items-center group">
                    <div className="w-20 h-20 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 z-10">
                        <Home size={32} strokeWidth={1.5} />
                    </div>
                    <h4 className="text-lg font-bold text-blue-600 mb-4">Potential ROI</h4>
                    <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto">
                        Our strategic consulting helps enhance your investment property's returns, ensuring you sell at least you 2x what your initial investment provides.
                    </p>
                </div>

                {/* Item 2: Design */}
                <div className="flex flex-col items-center group">
                    <div className="w-20 h-20 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 z-10">
                        <Paintbrush size={32} strokeWidth={1.5} />
                    </div>
                    <h4 className="text-lg font-bold text-blue-600 mb-4">Design</h4>
                    <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto">
                        Our interior design services enhance property appeal, guiding buyers. Our designers give a modern touch, making sure your space looks attractive.
                    </p>
                </div>

                {/* Item 3: Marketing */}
                <div className="flex flex-col items-center group">
                    <div className="w-20 h-20 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 z-10">
                        <CircleDollarSign size={32} strokeWidth={1.5} />
                    </div>
                    <h4 className="text-lg font-bold text-blue-600 mb-4">Marketing</h4>
                    <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto">
                        Strategic marketing campaigns effectively promote your property and reach the right buyers are done by our experts. Wide exposure is us.
                    </p>
                </div>
            </div>

            {/* Bottom Right Arrow */}
            <div className="flex justify-end mt-8 pr-4">
                <ChevronRight className="text-orange-500 w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
            </div>
        </div>

      </div>
    </section>
  );
};
export default WhyChooseUs;