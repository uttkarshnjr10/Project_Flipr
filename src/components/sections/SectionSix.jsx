import React, { useState } from 'react';

const SectionSix = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email.');
        return;
    }
    console.log(`Subscribing: ${email}`);
    alert('Subscribed successfully!');
    setEmail('');
  };

  return (
    <>
      {/* --- PART 1: CALL TO ACTION (PARALLAX IMAGE SECTION) --- */}
      <section 
        className="relative py-32 bg-fixed bg-center bg-cover bg-no-repeat flex items-center justify-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80")', // Brown leather sofa living room
          height: '500px'
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-snug drop-shadow-lg">
                Learn how we list, stage,<br/>
                and design homes to sell faster.
            </h2>
            <button className="bg-white text-blue-600 font-bold text-sm px-10 py-3.5 rounded shadow-lg hover:bg-gray-100 transition-colors uppercase tracking-widest">
                Learn More
            </button>
        </div>
      </section>


      {/* --- PART 2: NEWSLETTER BAR --- */}
     <section className="bg-blue-600 py-6">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
      
      {/* Left: Nav Links */}
      <div className="flex flex-wrap justify-center gap-8 text-white text-sm font-medium">
        <a href="#home" className="hover:text-blue-200 transition-colors">Home</a>
        <a href="#services" className="hover:text-blue-200 transition-colors">Services</a>
        <a href="#projects" className="hover:text-blue-200 transition-colors">Projects</a>
        <a href="#testimonials" className="hover:text-blue-200 transition-colors">Testimonials</a>
      </div>

      {/* Right: Subscribe Form (INLINE layout) */}
      <form
        onSubmit={handleSubscribe}
        className="flex items-center gap-3 w-full sm:w-auto"
      >
        <span className="text-white text-sm font-medium whitespace-nowrap">
          Subscribe for updates
        </span>

        <div className="flex w-full sm:w-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-2.5 bg-white text-gray-700 placeholder-gray-400 text-sm outline-none rounded-l-md w-full sm:w-64"
          />

          <button
            type="submit"
            className="bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-r-md hover:bg-blue-800 transition-colors"
          >
            Subscribe
          </button>
        </div>
      </form>
  </div>
</section>


    </>
  );
};
export default SectionSix;