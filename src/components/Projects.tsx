import { FiLock, FiDatabase, FiFileText, FiCpu } from 'react-icons/fi';

const projects = [
  {
    title: 'VFP to Postgres ETL & Dashboard',
    icon: <FiDatabase className="text-blue-400 mb-4" size={40} />,
    description: 'A robust ETL bridge extracting data from legacy Visual FoxPro (.DBF) systems into a modern PostgreSQL database, visualized through an enterprise-scale React web dashboard.',
    architecture: [
      'Batch processing (chunking) to prevent Node.js Out-of-Memory (OOM).',
      'Dual-engine Excel export strategy (Server-side Node.js & Client-side React).',
      'Bulletproof timezone bypass forcing string conversion to UTC 12:00 PM.'
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL'],
  },
  {
    title: 'Local Intelligent Document Processing',
    icon: <FiFileText className="text-blue-400 mb-4" size={40} />,
    description: 'A privacy-first document analysis suite that runs 100% offline. Automatically extracts, analyzes, and reconciles financial data from PDFs without exposing data to the cloud.',
    architecture: [
      'Hybrid extraction utilizing Tesseract OCR for embedded images.',
      'Local LLM (qwen2.5:3b via Ollama) for intelligent data matching.',
      'Smart flagging system (SAFE or MANUAL_REVIEW_REQUIRED).'
    ],
    tech: ['Node.js', 'TypeScript', 'Ollama (Local LLM)', 'Tesseract OCR'],
  },
  {
    title: 'ERP Automation Suite V9.0',
    icon: <FiCpu className="text-blue-400 mb-4" size={40} />,
    description: 'Robotic Process Automation (RPA) scripts designed to bypass manual data entry bottlenecks and auto-audit transactions on legacy desktop ERP systems.',
    architecture: [
      'Smart selectors to automatically locate target UI elements.',
      'Auto-audit recalculating grand totals, VAT, and multi-tier discounts.',
      'Resilient cursor strategy to skip failed transactions gracefully.'
    ],
    tech: ['Python', 'Tesseract OCR', 'RPA Automation'],
  }
];

const Projects = () => {
  return (
    <section id="portfolio" className="py-24 bg-gray-800 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Engineering</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Showcasing architectural solutions built for high-stakes enterprise environments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-gray-900 border border-gray-700 rounded-2xl p-8 flex flex-col hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex justify-between items-start gap-4 mb-4">
                {project.icon}
                <span className="inline-flex items-center gap-1.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap shrink-0">
                    <FiLock className="flex-shrink-0" size={14} />
                    <span>Enterprise / NDA</span>
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed flex-grow">
                {project.description}
              </p>

              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">Key Architecture</h4>
                <ul className="space-y-2">
                  {project.architecture.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-blue-500 mt-0.5">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-gray-800">
                {project.tech.map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="bg-gray-800 text-gray-300 px-3 py-1 rounded-md text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;