import React from 'react';

const Testimonials = ({ clients, loading }) => {
  if (loading) return <div className="py-20 text-center">Loading clients...</div>;

  return (
    <section className="relative bg-white py-24 overflow-hidden">
      {/* Background Watermark 'ial' */}
      <div className="absolute top-20 -left-10 text-gray-100 text-[250px] font-black leading-none select-none pointer-events-none opacity-60">
        ial
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
             <h2 className="text-3xl font-bold text-blue-700">Happy Clients</h2>
        </div>

        {clients.length === 0 ? (
           <p className="text-center text-gray-400">No testimonials yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {clients.map((client, index) => (
                  <div key={client._id || index} className="bg-white p-6 pt-12 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] relative mt-10 text-center border border-gray-50">
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                          <img 
                              src={client.image} 
                              alt={client.name} 
                              className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover" 
                          />
                      </div>
                      <p className="text-gray-400 text-[11px] italic mb-8 leading-relaxed">"{client.description}"</p>
                      <div className="text-left border-t border-gray-100 pt-4">
                          <h4 className="text-blue-600 font-bold text-sm">{client.name}</h4>
                          <span className="text-[10px] text-gray-400 block mt-0.5 uppercase tracking-wider">{client.designation}</span>
                      </div>
                  </div>
              ))}
          </div>
        )}
      </div>
    </section>
  );
};
export default Testimonials;