import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Products from '../components/Products';
import Industries from '../components/Industries';
import Features from '../components/Features';
import ECatalogue from '../components/ECatalogue';
import Clients from '../components/Clients';
import Enquiry from '../components/Enquiry';

const Home = ({ onOpenModal }) => {
  return (
    <>
      <Hero onOpenModal={onOpenModal} />
      <Features />
      <About />
      <Products />
      <Industries />
      <ECatalogue />
      <Clients />
      <Enquiry />
    </>
  );
};

export default Home;
