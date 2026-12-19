import React from 'react';
import Portfolio from '../components/Portfolio';
import CtaBanner from '../components/CtaBanner';

const ProjectsPage: React.FC = () => {
  return (
    <>
      <Portfolio isStandalonePage />
      <CtaBanner />
    </>
  );
};

export default ProjectsPage;
