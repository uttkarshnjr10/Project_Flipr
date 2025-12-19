import React from 'react';

const SectionThree = () => {
  return (
    <section className="relative bg-white py-24 overflow-hidden min-h-screen flex flex-col justify-center">
      
      {/* --- BACKGROUND WATERMARKS & DECORATIONS --- */}
      {/* Large Faint Blue Circle Left */}
      <div className="absolute top-1/3 -left-20 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>
      
      {/* Small Faint Blue Circle Right */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none"></div>

      {/* Dotted Grid Pattern (Top Right) */}
      <div className="absolute top-10 right-10 opacity-20 pointer-events-none">
          <div className="grid grid-cols-6 gap-2">
             {[...Array(24)].map((_, i) => (
                 <div key={i} className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
             ))}
          </div>
      </div>

      {/* Chevron Arrows (Faint Background) */}
      <div className="absolute top-1/4 left-10 text-gray-100 text-9xl font-bold opacity-40 pointer-events-none select-none">
          &lt;
      </div>
      <div className="absolute bottom-1/4 right-10 text-gray-100 text-9xl font-bold opacity-40 pointer-events-none select-none">
          &gt;
      </div>


      {/* --- MAIN CONTENT --- */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* IMAGE COLLAGE SECTION */}
        <div className="relative h-[500px] mb-16 max-w-4xl mx-auto">
            
            {/* 1. CENTER IMAGE (Largest) */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-20 w-[300px] h-[380px] bg-gray-200 shadow-xl overflow-hidden">
                <img 
                    src="https://img.freepik.com/free-photo/colleagues-working-together-project_23-2148432360.jpg" 
                    alt="Center Discussion" 
                    className="w-full h-full object-cover"
                />
            </div>

            {/* 2. LEFT IMAGE (Handshake) */}
            <div className="absolute top-12 left-4 md:left-20 z-10 w-[200px] h-[200px] bg-white p-2 shadow-lg">
                <div className="w-full h-full overflow-hidden relative">
                    <img 
                        src="https://img.freepik.com/free-photo/business-partners-shaking-hands-agreement_23-2148750800.jpg" 
                        alt="Handshake" 
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Orange Corner (Bottom Left) */}
                <div className="absolute -bottom-4 -left-4 w-12 h-12 border-l-8 border-b-8 border-orange-500"></div>
            </div>

            {/* Blue Square Decoration (Left of Center) */}
            <div className="absolute top-8 left-[35%] w-16 h-16 bg-blue-500 z-0 hidden md:block"></div>


            {/* 3. RIGHT IMAGE (Meeting) */}
            <div className="absolute bottom-12 right-4 md:right-20 z-30 w-[240px] h-[160px] bg-white p-2 shadow-lg">
                <div className="w-full h-full overflow-hidden relative">
                     <img 
                        src="https://img.freepik.com/free-photo/happy-couple-meeting-financial-advisor_23-2148790076.jpg" 
                        alt="Client Meeting" 
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Orange Corner (Bottom Right) */}
                <div className="absolute -bottom-4 -right-4 w-12 h-12 border-r-8 border-b-8 border-orange-500"></div>
            </div>

             {/* Blue Corner Decoration (Top Right of Collage) */}
             <div className="absolute top-10 right-[30%] w-16 h-16 border-t-8 border-r-8 border-blue-500 z-0 hidden md:block"></div>

             {/* Small Blue Square (Floating Left) */}
             <div className="absolute bottom-32 left-[15%] w-12 h-12 bg-blue-100 opacity-50 z-0"></div>

        </div>


        {/* TEXT CONTENT SECTION */}
        <div className="text-center max-w-3xl mx-auto mt-8">
            <div className="inline-block mb-8">
                 <h2 className="text-3xl font-bold text-blue-600 mb-2">About Us</h2>
                 <div className="h-1 w-16 bg-blue-500 mx-auto rounded-full"></div>
            </div>

            <p className="text-gray-500 text-sm leading-7 mb-10 px-4">
                Fifteen years of experience in real estate, excellent customer service and a 
                commitment to work hard, listen and follow through. We provide quality service to 
                build relationships with clients and more importantly, maintain those relationships 
                by communicating effectively.
            </p>

            <button className="bg-white border border-blue-200 text-blue-500 text-xs font-bold py-3 px-10 hover:bg-blue-50 transition-colors uppercase tracking-widest rounded-sm shadow-sm">
                Learn More
            </button>
        </div>

      </div>
    </section>
  );
};
export default SectionThree;