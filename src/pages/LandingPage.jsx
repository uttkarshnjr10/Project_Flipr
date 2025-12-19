import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/sections/HeroSection';
import SectionTwo from '../components/sections/SectionTwo';
import SectionThree from '../components/sections/SectionThree';
import SectionFour from '../components/sections/SectionFour';
import SectionFive from '../components/sections/SectionFive';
import SectionSix from '../components/sections/SectionSix';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
  return (
    <div className="font-sans text-gray-800 bg-white">
      <Navbar />

      <main className="flex flex-col">
        <HeroSection />
        <SectionTwo />
        <SectionThree />
        <SectionFour />
        <SectionFive />
        <SectionSix />
        <Footer />
      </main>
    </div>
  );
};

export default LandingPage;
