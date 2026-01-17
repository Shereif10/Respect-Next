import Hero from '@/components/Hero/Hero'
import CoreValues from "../components/CoreValues/CoreValues";
import React from 'react'
import OurWork from '@/components/OurWork/OurWork';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import OurClients from '@/components/OurClients/OurClients';
import Footer from '@/components/Footer/Footer';

export default function HomePage() {
  return (
    <>
      <div className="mainContainer">
        <Hero />
      </div>
      <CoreValues />
      <div className="mainContainer">
        <OurWork />
        <WhyChooseUs />
        <OurClients />
        <Footer />
      </div>
    </>
  );
}
