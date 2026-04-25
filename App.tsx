import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowDemo from './components/WorkflowDemo';
import Impact from './components/Impact';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import SystemDiagram from './components/SystemDiagram';
import CodeShowcase from './components/CodeShowcase';
import Projects from './components/Projects';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-secondary selection:text-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <WorkflowDemo />
        <Impact />
        <Skills />
        <Experience />
        <Achievements />
        <SystemDiagram />
        <CodeShowcase />
        <Projects />
      </main>
      <Footer />
    </div>
  );
};

export default App;
