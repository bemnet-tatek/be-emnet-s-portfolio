import React from 'react';
import { Briefcase, BookOpen, Award } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-brand-light">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-brand-dark mb-12 text-center">Journey So Far</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-brand-blue rounded-lg text-white">
                <Briefcase size={20} />
              </div>
              <h3 className="text-xl font-bold text-brand-dark">Experience</h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <h4 className="text-lg font-semibold text-gray-900 mb-2">Leadership</h4>
               <ul className="space-y-2">
                  {RESUME_DATA.experience.leadership.map((item, idx) => (
                    <li key={idx} className="flex items-start text-gray-600">
                       <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                       {item}
                    </li>
                  ))}
               </ul>
            </div>

             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <h4 className="text-lg font-semibold text-gray-900 mb-2">Volunteering</h4>
               <ul className="space-y-2">
                  {RESUME_DATA.experience.volunteering.map((item, idx) => (
                    <li key={idx} className="flex items-start text-gray-600">
                       <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                       {item}
                    </li>
                  ))}
               </ul>
            </div>
          </div>

          {/* Education Column */}
           <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-brand-blue rounded-lg text-white">
                <BookOpen size={20} />
              </div>
              <h3 className="text-xl font-bold text-brand-dark">Education & Certs</h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-semibold text-gray-900">High School Graduate</h4>
                  <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">{RESUME_DATA.education.high_school.completion_year}</span>
               </div>
               <p className="text-gray-600 mb-2">Addis Ababa, Ethiopia</p>
               <p className="text-brand-blue font-medium">Overall Score: {RESUME_DATA.education.high_school.score}</p>
            </div>

             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <h4 className="text-lg font-semibold text-gray-900 mb-2">Certifications</h4>
               <ul className="space-y-2">
                  {RESUME_DATA.education.certifications.map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 gap-2">
                       <Award size={16} className="text-yellow-500" />
                       {item}
                    </li>
                  ))}
               </ul>
            </div>
          </div>
        </div>
        
        {/* Achievements Banner */}
        <div className="mt-12 bg-brand-dark rounded-2xl p-8 text-white relative overflow-hidden">
           <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6">Key Achievements</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                 {RESUME_DATA.achievements.map((ach, idx) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                       <p className="font-medium">{ach}</p>
                    </div>
                 ))}
              </div>
           </div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue opacity-20 blur-3xl rounded-full -mr-16 -mt-16"></div>
        </div>
      </div>
    </section>
  );
};
