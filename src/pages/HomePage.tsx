import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Certification from '../components/Certification';
import CtaBanner from '../components/CtaBanner';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio limit={4} />
      <Certification />
      <CtaBanner />
    </>
  );
};

export default HomePage;
