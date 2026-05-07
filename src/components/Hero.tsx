import { FileText, Mail } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800 px-6">
      <div className="max-w-4xl mx-auto text-center z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white">
          Hi, I'm <span className="text-blue-500">Bayu Oktovian</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-8">
          IT Infrastructure & Automation Developer
        </h2>
        <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          I specialize in modernizing legacy systems, engineering scalable ETL pipelines, and developing AI-driven automation tools. Bridging the gap between traditional IT operations and Full-Stack software engineering.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#contact"
            className="px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors duration-300 w-full sm:w-auto"
          >
            Contact Me
          </a>
          <a
            href="./CV_BAYU_ENG.pdf"
            download="Bayu_Oktovian_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-lg bg-gray-800 text-white font-semibold border border-gray-700 hover:border-blue-500 hover:text-blue-400 transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <FileText size={20} />
            Download Resume
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a href="https://www.linkedin.com/in/bayu-oktovian-6a28b6324/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
            <FiLinkedin size={28} />
          </a>
          <a href="https://github.com/Bayu675" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <FiGithub size={28} />
          </a>
          <a href="mailto:bayuoktovian21@gmail.com" className="text-gray-400 hover:text-red-500 transition-colors">
            <Mail size={28} />
          </a>
        </div>
      </div>
      
      {/* Subtle Background Glow Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
    </section>
  );
};

export default Hero;
