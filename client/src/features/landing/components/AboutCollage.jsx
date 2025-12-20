import React from 'react';

const AboutCollage = () => {
  return (
    <div className="max-w-6xl mx-auto mb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">

        {/* LEFT IMAGE (up + slightly toward center) */}
        <div className="relative bg-white p-2 shadow-lg transform -translate-y-6 translate-x-4 md:translate-x-0">
          <img
            src="https://img.freepik.com/free-photo/business-partners-shaking-hands-agreement_23-2148750800.jpg"
            alt="Handshake"
            className="w-full h-[180px] object-cover"
          />
          <div className="absolute -bottom-3 -left-3 w-10 h-10 border-l-8 border-b-8 border-orange-500" />
        </div>

        {/* CENTER IMAGE */}
        <div className="relative bg-white p-2 shadow-xl">
          <img
            src="https://img.freepik.com/free-photo/colleagues-working-together-project_23-2148432360.jpg"
            alt="Team Discussion"
            className="w-full h-[300px] object-cover"
          />
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-3 bg-blue-500" />
          <div className="absolute -top-3 -right-3 w-10 h-10 border-t-8 border-r-8 border-blue-500" />
        </div>

        {/* RIGHT IMAGE (down + slightly toward center) */}
        <div className="relative bg-white p-2 shadow-lg transform translate-y-6 -translate-x-4 md:translate-x-0">
          <img
            src="https://img.freepik.com/free-photo/happy-couple-meeting-financial-advisor_23-2148790076.jpg"
            alt="Client Meeting"
            className="w-full h-[180px] object-cover"
          />
          <div className="absolute -bottom-3 -right-3 w-10 h-10 border-r-8 border-b-8 border-orange-500" />
        </div>

      </div>
    </div>
  );
};

export default AboutCollage;
