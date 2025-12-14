import React from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Instagram, Send } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          
          {/* Call to Action */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Connect!</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              I'm actively seeking opportunities to study Software Engineering abroad starting September 2026. 
              Open to collaborations and mentorship.
            </p>
            <div className="flex gap-4">
               <a href={`mailto:${RESUME_DATA.contact_info.email}`} className="bg-brand-blue hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center">
                 <Mail size={18} className="mr-2" />
                 Email Me
               </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-brand-blue" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Location</h4>
                <p className="text-gray-400">{RESUME_DATA.contact_info.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-brand-blue" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Email</h4>
                <p className="text-gray-400">{RESUME_DATA.contact_info.email}</p>
              </div>
            </div>

             <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Send size={20} className="text-brand-blue" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Socials</h4>
                <div className="flex gap-4 mt-2">
                   <a href={RESUME_DATA.online_links.github} className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
                   <a href={RESUME_DATA.online_links.linkedin} className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                   <a href={RESUME_DATA.online_links.instagram} className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 Be’emnet Tatek Tesfaye. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
             <span>Built with React & Tailwind</span>
             <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
             <span>AI Assisted</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
