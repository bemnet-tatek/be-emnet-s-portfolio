export interface BasicInfo {
  name: string;
  title: string;
  profile_photo: string;
}

export interface AboutMe {
  bio: string;
  background: string;
  goals: string;
  interests: string[];
}

export interface Skills {
  technical: string[];
  tools: string[];
  soft_skills: string[];
}

export interface Experience {
  leadership: string[];
  volunteering: string[];
  learning_journey: string[];
}

export interface Project {
  title: string;
  description: string;
  links: string[];
  screenshots: string[];
}

export interface Education {
  high_school: {
    completion_year: number;
    score: string;
  };
  certifications: string[];
  upcoming: string[];
}

export interface ContactInfo {
  location: string;
  email: string;
  phone: string;
}

export interface OnlineLinks {
  github: string;
  linkedin: string;
  instagram: string;
  telegram: string;
}

export interface PersonalBranding {
  colors: string[];
  tone: string;
  style: string;
  logo: string;
}

export interface ResumeData {
  basic_info: BasicInfo;
  about_me: AboutMe;
  skills: Skills;
  experience: Experience;
  projects: Project[];
  education: Education;
  achievements: string[];
  contact_info: ContactInfo;
  online_links: OnlineLinks;
  resume_cv: string;
  testimonials: string[];
  personal_branding: PersonalBranding;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}
