export interface ProfileConfig {
  brand: string;
  fullName: string;
  heroTitleLine: string;
  heroDescriptor: string;
  academic: {
    university: string;
    degree: string;
    specialization: string;
    expectedGraduation: string;
  };
  contact: {
    email: string;
    emailConfigured: boolean;
    githubUrl: string;
    githubHandle: string;
    githubConfigured: boolean;
    linkedinUrl: string;
    linkedinHandle: string;
    linkedinConfigured: boolean;
    resumeUrl: string;
    resumeConfigured: boolean;
  };
}

export const PROFILE: ProfileConfig = {
  brand: 'TVISHA®',
  fullName: 'Tvisha Bansal',
  heroTitleLine: "HI, I'M TVISHA.",
  heroDescriptor:
    'AI/ML ENGINEER IN THE MAKING & PRODUCT BUILDER. TURNING IDEAS INTO INTELLIGENT, PRACTICAL SYSTEMS.',
  academic: {
    university: 'Chitkara University, Punjab',
    degree: 'B.E. Computer Science Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    expectedGraduation: '2028',
  },
  contact: {
    email: 'bansaltvisha43@gmail.com',
    emailConfigured: true,
    githubUrl: 'https://github.com/Tvisha-tech88',
    githubHandle: 'github.com/Tvisha-tech88',
    githubConfigured: true,
    linkedinUrl: 'https://www.linkedin.com/in/tvisha-bansal/',
    linkedinHandle: 'linkedin.com/in/tvisha-bansal',
    linkedinConfigured: true,
    resumeUrl: '/tvisha-bansal-resume.pdf',
    resumeConfigured: true,
  },
};
