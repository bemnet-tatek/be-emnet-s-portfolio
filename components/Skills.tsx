import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { RESUME_DATA } from '../constants';

const data = [
  { subject: 'AI Workflow', A: 90, fullMark: 100 },
  { subject: 'Programming', A: 85, fullMark: 100 },
  { subject: 'Leadership', A: 95, fullMark: 100 },
  { subject: 'Communication', A: 90, fullMark: 100 },
  { subject: 'Problem Solving', A: 85, fullMark: 100 },
  { subject: 'Teamwork', A: 90, fullMark: 100 },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <div className="w-full md:w-1/2">
             <h2 className="text-3xl font-bold text-brand-dark mb-2">Skills & Expertise</h2>
             <p className="text-gray-500 mb-8">A balance of technical proficiency and strong leadership abilities.</p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.skills.technical.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-blue-50 text-brand-blue rounded-lg text-sm font-medium border border-blue-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Tools & Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.skills.tools.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium border border-gray-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.skills.soft_skills.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium border border-gray-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 h-[400px]">
            {/* Using Recharts to visualize the skill balance */}
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="#2563EB"
                  strokeWidth={2}
                  fill="#2563EB"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
             <p className="text-center text-xs text-gray-400 mt-2">Proficiency Visualization</p>
          </div>

        </div>
      </div>
    </section>
  );
};
