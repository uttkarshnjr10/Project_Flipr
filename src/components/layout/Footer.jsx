import { Twitter, Youtube, Facebook, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#121422] to-[#1b1f2f]">
      {/* Top divider line */}
      <div className="h-[2px] bg-blue-500/80" />

      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
        
        {/* Left */}
        <p className="text-sm text-gray-300">
          All Rights Reserved 2023
        </p>

        {/* Center Logo */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <div className="w-5 h-5 border-2 border-white rotate-45" />
            <div className="w-4 h-4 bg-blue-500 mt-[-6px]" />
          </div>
          <span className="text-2xl font-semibold">
            Real <span className="font-light">nest</span>
          </span>
        </div>

        {/* Right Social Icons */}
        <div className="flex gap-4">
          {[Twitter, Youtube, Facebook, Linkedin].map((Icon, index) => (
            <div
              key={index}
              className="w-10 h-10 rounded-full bg-white text-[#121422] flex items-center justify-center hover:bg-blue-500 hover:text-white transition"
            >
              <Icon size={18} />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
