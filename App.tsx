import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import UnfairAdvantage from './components/UnfairAdvantage';
import Flywheel from './components/Flywheel';
import Traction from './components/Traction';
import Opportunity from './components/Opportunity';
import Vision from './components/Vision';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-mech-900 text-white font-sans selection:bg-mech-accent selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <UnfairAdvantage />
        <Problem />
        <Flywheel />
        <Traction />
        <Vision />
        <Opportunity />
      </main>
      <Footer />
    </div>
  );
};

export default App;