import React from 'react';
import Hero from "../components/Hero";
import Featuredcollections from "../components/Featuredcollections";
import Calltoaction from "../components/Calltoaction";
import Testimonials from "../components/Testimonials";
import Footer from '../components/Footer';
import TrendingCarousel from '../components/TrendingCarousel';
const Home = () => {
  return (
    <div className="min-h-screen bg-[#0a0e17] flex flex-col items-center px-4 relative">
      <Hero />
      <TrendingCarousel/>
      <Featuredcollections />
      <Calltoaction />
      <Testimonials />
      <Footer/>
    </div>
  );
};

export default Home;
