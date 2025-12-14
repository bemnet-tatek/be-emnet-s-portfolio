import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About'; // We will define this inline if not separate, but good practice to keep clean.
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';

// Simple About component since it wasn't made in the previous steps
const About: React.FC = () => {
    return null; // The Hero covers most "About" needs, but we can integrate more detailed bio in Hero or Experience.
                 // Actually, let's just let the sections flow.
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-light font-sans text-slate-900 selection:bg-brand-blue selection:text-white">
      <Navigation />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;
