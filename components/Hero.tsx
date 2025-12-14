import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-brand-blue text-xs font-semibold tracking-wide uppercase mb-6">
            Portfolio 2025
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-brand-dark mb-6 leading-tight">
            Hi, I'm <br />
            <span className="text-brand-blue">{RESUME_DATA.basic_info.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
            {RESUME_DATA.basic_info.title}. <br />
            <span className="text-base text-gray-500 mt-2 block">
              {RESUME_DATA.about_me.bio}
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand-dark text-white rounded-lg font-medium hover:bg-gray-800 transition-colors group"
            >
              Contact Me
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={RESUME_DATA.resume_cv}
              className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 bg-white text-gray-700 rounded-lg font-medium hover:border-brand-blue hover:text-brand-blue transition-colors"
            >
              <Download className="mr-2 w-4 h-4" />
              Download CV
            </a>
          </div>

          <div className="mt-16 flex items-center gap-8">
            <div className="flex flex-col">
                <span className="text-3xl font-bold text-brand-dark">{RESUME_DATA.education.high_school.score}</span>
                <span className="text-sm text-gray-500 uppercase tracking-wide">Grade 12 Score</span>
            </div>
             <div className="w-px h-12 bg-gray-200"></div>
             <div className="flex flex-col">
                <span className="text-3xl font-bold text-brand-dark">{RESUME_DATA.education.high_school.completion_year}</span>
                <span className="text-sm text-gray-500 uppercase tracking-wide">Graduation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
