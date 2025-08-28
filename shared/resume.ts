export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  url?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate?: string;
  url?: string;
  github?: string;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

export interface ResumeSection {
  id: string;
  type: 'personal' | 'summary' | 'experience' | 'skills' | 'education' | 'certifications' | 'projects' | 'custom';
  title: string;
  data: PersonalInfo | string | ExperienceItem[] | SkillCategory[] | EducationItem[] | CertificationItem[] | ProjectItem[] | CustomSection;
  isVisible: boolean;
  order: number;
}

export interface Resume {
  id: string;
  title: string;
  sections: ResumeSection[];
  template: string;
  updatedAt: string;
}

export const createDefaultResume = (): Resume => ({
  id: 'default',
  title: 'My Resume',
  sections: [
    {
      id: 'personal',
      type: 'personal',
      title: 'Profile',
      data: {
        fullName: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, NY',
        website: 'johndoe.com',
        linkedin: 'linkedin.com/in/johndoe'
      } as PersonalInfo,
      isVisible: true,
      order: 0
    },
    {
      id: 'summary',
      type: 'summary',
      title: 'Professional Summary / Objective',
      data: 'Experienced software developer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable applications and leading cross-functional teams.\n\n(For freshers: Recent computer science graduate with strong foundation in programming and passion for software development. Seeking to apply technical skills and eagerness to learn in a dynamic development environment.)',
      isVisible: true,
      order: 1
    },
    {
      id: 'experience',
      type: 'experience',
      title: 'Work Experience',
      data: [
        {
          id: 'exp1',
          company: 'Tech Solutions Inc.',
          position: 'Senior Software Developer',
          startDate: '2021-03',
          endDate: '',
          current: true,
          description: '• Led development of microservices architecture serving 100k+ users\n• Implemented CI/CD pipelines reducing deployment time by 60%\n• Mentored junior developers and conducted code reviews'
        },
        {
          id: 'exp2',
          company: 'Digital Innovations LLC',
          position: 'Full Stack Developer',
          startDate: '2019-06',
          endDate: '2021-02',
          current: false,
          description: '• Built responsive web applications using React and Node.js\n• Optimized database queries improving performance by 40%\n• Collaborated with design team to implement pixel-perfect UIs'
        }
      ] as ExperienceItem[],
      isVisible: true,
      order: 2
    },
    {
      id: 'skills',
      type: 'skills',
      title: 'Skills',
      data: [
        {
          id: 'tech',
          category: 'Technical Skills',
          skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker']
        },
        {
          id: 'soft',
          category: 'Soft Skills',
          skills: ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Project Management']
        }
      ] as SkillCategory[],
      isVisible: true,
      order: 3
    },
    {
      id: 'education',
      type: 'education',
      title: 'Education',
      data: [
        {
          id: 'edu1',
          institution: 'University of Technology',
          degree: 'Bachelor of Science',
          field: 'Computer Science',
          startDate: '2015-09',
          endDate: '2019-05',
          gpa: '3.8'
        }
      ] as EducationItem[],
      isVisible: true,
      order: 4
    },
    {
      id: 'projects',
      type: 'projects',
      title: 'Projects',
      data: [
        {
          id: 'proj1',
          name: 'E-commerce Platform',
          description: 'Built a full-stack e-commerce platform with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and admin dashboard.',
          technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
          startDate: '2023-01',
          endDate: '2023-06',
          url: 'https://demo-ecommerce.com',
          github: 'https://github.com/johndoe/ecommerce-platform'
        },
        {
          id: 'proj2',
          name: 'Task Management App',
          description: 'Developed a collaborative task management application with real-time updates using WebSocket technology.',
          technologies: ['Vue.js', 'Express', 'MongoDB', 'Socket.io'],
          startDate: '2022-08',
          endDate: '2022-12',
          github: 'https://github.com/johndoe/task-manager'
        }
      ] as ProjectItem[],
      isVisible: true,
      order: 5
    },
    {
      id: 'certifications',
      type: 'certifications',
      title: 'Certifications',
      data: [
        {
          id: 'cert1',
          name: 'AWS Certified Solutions Architect',
          issuer: 'Amazon Web Services',
          date: '2022-03',
          expiryDate: '2025-03',
          url: 'https://aws.amazon.com/certification/'
        }
      ] as CertificationItem[],
      isVisible: true,
      order: 6
    }
  ],
  template: 'modern',
  updatedAt: new Date().toISOString()
});
