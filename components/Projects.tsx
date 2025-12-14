import React from 'react';
import { Github, ExternalLink, Code } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-brand-dark mb-4">Featured Projects</h2>
            <p className="text-gray-500 max-w-lg">
              Applying structured problem-solving and AI workflow design to real-world scenarios.
            </p>
          </div>
          <a href={RESUME_DATA.online_links.github} className="hidden md:flex items-center text-brand-blue hover:text-blue-700 font-medium transition-colors">
            View all on GitHub <ExternalLink size={16} className="ml-2" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESUME_DATA.projects.map((project, idx) => (
            <div key={idx} className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100 relative">
                <img 
                  src={project.screenshots[0]} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {project.links[0] && (
                     <a href={project.links[0]} className="p-2 bg-white rounded-full text-brand-dark hover:text-brand-blue transition-colors">
                        <Github size={20} />
                     </a>
                  )}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-brand-dark">{project.title}</h3>
                  <Code size={18} className="text-gray-400" />
                </div>
                <p className="text-gray-600 mb-6 flex-1 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="px-3 py-1 bg-blue-50 text-brand-blue text-xs font-semibold rounded-full">
                        AI Workflow
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                        Problem Solving
                    </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
           <a href={RESUME_DATA.online_links.github} className="inline-flex items-center text-brand-blue font-medium">
            View all on GitHub <ExternalLink size={16} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};
