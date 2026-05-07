import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';
import FadeIn from './components/FadeIn';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-sans text-gray-100 selection:bg-blue-500 selection:text-white">
      <main>
        {/* Hero doesn't need heavy scroll delay since it's at the very top */}
        <FadeIn delay={0.1}>
          <Hero />
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <TechStack />
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <Projects />
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <Contact />
        </FadeIn>
      </main>
    </div>
  );
};

export default App;