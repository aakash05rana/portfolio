import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowDemo from './components/WorkflowDemo';
import Impact from './components/Impact';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Writing from './components/Writing';
import SystemDiagram from './components/SystemDiagram';
import CodeShowcase from './components/CodeShowcase';
import Projects from './components/Projects';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import Section from './components/Section';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-secondary selection:text-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Section id="workflow"><WorkflowDemo /></Section>
        <Section id="impact"><Impact /></Section>
        <Section id="skills"><Skills /></Section>
        <Section id="experience"><Experience /></Section>
        <Section id="writing"><Writing /></Section>
        <Section id="achievements"><Achievements /></Section>
        <Section id="architecture"><SystemDiagram /></Section>
        <Section id="code"><CodeShowcase /></Section>
        <Section id="projects"><Projects /></Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
