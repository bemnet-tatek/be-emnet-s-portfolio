import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  basic_info: {
    name: "Be’emnet Tatek Tesfaye",
    title: "Aspiring Software Engineer | AI Enthusiast | Student Leader",
    profile_photo: "https://picsum.photos/400/400" 
  },
  about_me: {
    bio: "Grade 12 graduate from Addis Ababa, Ethiopia (2025) with an overall score of 85/100.",
    background: "Strong academic foundation with certificates including AAU e-she, school academic awards, and volunteer service.",
    goals: "Secure admission and funding for a Bachelor’s in Software Engineering/Computer Science abroad by September 2026.",
    interests: ["Software Engineering", "Computer Science", "Leadership", "Athletics", "Volunteering", "Word of Faith doctrinal study"]
  },
  skills: {
    technical: ["AI workflow design", "Programming fundamentals", "Structured problem-solving"],
    tools: ["GitHub", "Productivity apps", "Project planning frameworks"],
    soft_skills: ["Leadership", "Teamwork", "Communication", "Discipline", "Volunteering spirit"]
  },
  experience: {
    leadership: ["Basketball Team Captain", "Batch Committee Senior"],
    volunteering: ["Librarian Volunteer", "HHOJ Volunteer"],
    learning_journey: ["AI Workflow Project", "Doctrinal synthesis studies"]
  },
  projects: [
    {
      title: "AI Workflow Project",
      description: "Designed and executed a structured AI workflow showcasing technical and problem-solving ability.",
      links: ["#"],
      screenshots: ["https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"]
    }
  ],
  education: {
    high_school: {
      completion_year: 2025,
      score: "85/100"
    },
    certifications: ["AAU e-she certificate", "School academic awards", "Volunteer certificates"],
    upcoming: ["Duolingo English Test (planned for scholarship applications)"]
  },
  achievements: [
    "Academic excellence (85/100 score)",
    "Leadership recognition (captain, senior committee)",
    "Certificates in volunteering and academic programs"
  ],
  contact_info: {
    "location": "Addis Ababa, Ethiopia",
    "email": "beemnettatek@gmail.com", 
    "phone": "+251 900 000 000" 
  },
  online_links: {
    "github": "https://github.com/bemnet-tatek",
    "linkedin": "https://www.linkedin.com/in/be-emnet-tatek-234a833a0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    "instagram": "https://www.instagram.com/itz._bemnet/",
    "telegram": "https://t.me/dragon_bem"
  },
  resume_cv: "#",
  testimonials: [
    "Dedicated and disciplined leader on the court and in the classroom.",
    "Showcases exceptional problem-solving skills in tech projects."
  ],
  personal_branding: {
    "colors": ["Blue", "White", "Black"],
    "tone": "Professional, structured, inspiring",
    "style": "Minimalist, modern, tech-oriented",
    "logo": "https://picsum.photos/100/100"
  }
};

export const GEMINI_SYSTEM_INSTRUCTION = `
You are an AI assistant for Be’emnet Tatek Tesfaye's personal portfolio website. 
Your role is to answer questions about Be’emnet based strictly on the provided resume context.
Be professional, encouraging, and concise.

Context:
Name: ${RESUME_DATA.basic_info.name}
Title: ${RESUME_DATA.basic_info.title}
Bio: ${RESUME_DATA.about_me.bio}
Goals: ${RESUME_DATA.about_me.goals}
Skills: ${RESUME_DATA.skills.technical.join(', ')}, ${RESUME_DATA.skills.tools.join(', ')}
Experience: Leadership (${RESUME_DATA.experience.leadership.join(', ')}), Volunteering (${RESUME_DATA.experience.volunteering.join(', ')}).
Projects: ${RESUME_DATA.projects.map(p => p.title + ": " + p.description).join('; ')}
Education: Grade 12 Graduate (2025), Score 85/100.
Certifications: ${RESUME_DATA.education.certifications.join(', ')}

If a user asks about something not in this list, politely say you don't have that information but suggest they contact Be’emnet directly via email.
`;