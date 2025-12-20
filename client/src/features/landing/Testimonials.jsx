import React from 'react';

const fallbackClients = [
  {
    name: 'Rawan Smith',
    designation: 'NYC',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Shipra Kayak',
    designation: 'Los Angeles, CA',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'John Lapora',
    designation: 'Dallas, TX',
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Marry Freeman',
    designation: 'Marketing Manager · Miami, FL',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Lucy',
    designation: 'San Francisco, CA',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
];

const Testimonials = ({ clients = [], loading }) => {
  if (loading) {
    return <div className="py-20 text-center">Loading clients...</div>;
  }

  const data = clients.length > 0 ? clients : fallbackClients;

  return (
    <section className="relative bg-white py-24 overflow-hidden">
      {/* Background watermark */}
      <div className="absolute top-20 -left-10 text-gray-100 text-[250px] font-black leading-none select-none pointer-events-none opacity-60">
        ial
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-24">
          <h2 className="text-3xl font-bold text-blue-700">
            Happy Clients
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {data.map((client, index) => (
            <div
              key={client._id || index}
              className="bg-white pt-14 pb-6 px-6 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] relative text-center border border-gray-50 flex flex-col justify-between"
            >
              {/* Avatar */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <img
                  src={client.image}
                  alt={client.name}
                  className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover"
                />
              </div>

              {/* Testimonial */}
              <p className="text-gray-400 text-[12px] italic leading-relaxed mb-6">
                “{client.description}”
              </p>

              {/* Divider */}
              <div className="border-t border-gray-100 pt-4 text-left">
                <h4 className="text-blue-600 font-semibold text-sm">
                  {client.name}
                </h4>
                <span className="text-[11px] text-gray-400 block mt-1">
                  {client.designation}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
