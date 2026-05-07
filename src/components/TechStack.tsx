import { 
  SiPython, 
  SiTypescript, 
  SiNodedotjs, 
  SiReact, 
  SiPrisma, 
  SiPostgresql, 
  SiTailwindcss,
  SiFastapi
} from 'react-icons/si';
import { FiServer, FiDatabase, FiLayout, FiCpu } from 'react-icons/fi';

const techCategories = [
  {
    title: 'Backend & APIs',
    icon: <FiServer className="text-blue-500 mb-4" size={32} />,
    description: 'Building scalable logic and high-performance routing.',
    skills: [
      { name: 'Node.js', logo: <SiNodedotjs /> },
      { name: 'Python', logo: <SiPython /> },
      { name: 'FastAPI', logo: <SiFastapi /> },
      { name: 'TypeScript', logo: <SiTypescript /> },
    ],
  },
  {
    title: 'Data & Architecture',
    icon: <FiDatabase className="text-blue-500 mb-4" size={32} />,
    description: 'Designing robust data pipelines and bridging legacy systems.',
    skills: [
      { name: 'PostgreSQL', logo: <SiPostgresql /> },
      { name: 'Prisma ORM', logo: <SiPrisma /> },
      { name: 'ETL Pipelines', logo: <FiDatabase /> },
      { name: 'Visual FoxPro', logo: <FiServer /> },
    ],
  },
  {
    title: 'AI & Automation',
    icon: <FiCpu className="text-blue-500 mb-4" size={32} />,
    description: 'Implementing Local LLMs and bypassing manual bottlenecks.',
    skills: [
      { name: 'Local LLM (Ollama)', logo: <FiCpu /> },
      { name: 'Tesseract OCR', logo: <FiCpu /> },
      { name: 'RPA Bots', logo: <FiCpu /> },
    ],
  },
  {
    title: 'Frontend & UI',
    icon: <FiLayout className="text-blue-500 mb-4" size={32} />,
    description: 'Crafting responsive, enterprise-grade web dashboards.',
    skills: [
      { name: 'React', logo: <SiReact /> },
      { name: 'Tailwind CSS', logo: <SiTailwindcss /> },
    ],
  },
];

const TechStack = () => {
  return (
    <section id="skills" className="py-24 bg-gray-900 border-t border-gray-800 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Tech Arsenal</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A curated stack of modern tools and frameworks I use to solve complex engineering problems and streamline enterprise operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techCategories.map((category, index) => (
            <div 
              key={index} 
              className="bg-gray-800/50 border border-gray-700 p-8 rounded-2xl hover:border-blue-500/50 transition-colors duration-300"
            >
              {category.icon}
              <h3 className="text-2xl font-semibold text-white mb-2">{category.title}</h3>
              <p className="text-gray-400 mb-6">{category.description}</p>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex} 
                    className="flex items-center gap-2 bg-gray-900 border border-gray-700 px-4 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:border-blue-500 cursor-default transition-all"
                  >
                    <span className="text-blue-400">{skill.logo}</span>
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;