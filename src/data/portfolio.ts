export interface SocialLink {
  label: string;
  url: string;
  icon: string; // lucide-react icon name
  description?: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'other';
  icon?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface PortfolioData {
  // Terminal header
  terminal: {
    username: string;
    hostname: string;
    welcomeMessage: string[];
    promptSymbol: string;
  };

  // Hero section
  hero: {
    name: string;
    title: string;
    subtitle: string;
    tagline: string;
    ctaText: string;
    ctaLink: string;
  };

  // About section
  about: {
    title: string;
    description: string[];
    stats: {
      label: string;
      value: string;
    }[];
  };

  // Skills
  skills: Skill[];

  // Projects
  projects: Project[];

  // Experience
  experience: Experience[];

  // Social links
  socialLinks: SocialLink[];

  // Footer
  footer: {
    copyright: string;
    madeWith: string;
  };

  // Music player
  music: {
    enabled: boolean;
    tracks: {
      title: string;
      artist: string;
      src: string;
      cover?: string;
    }[];
    autoPlay: boolean;
    volume: number;
  };

  // Particles/custom cursor
  effects: {
    particlesEnabled: boolean;
    customCursorEnabled: boolean;
    reducedMotion: boolean;
  };
}

// Default portfolio data - replace with your actual content
export const portfolioData: PortfolioData = {
  terminal: {
    username: 'visitor',
    hostname: 'portfolio',
    welcomeMessage: [
      'Welcome to my portfolio.',
      'Type "help" for available commands.',
      ' ',
    ],
    promptSymbol: '$',
  },

  hero: {
    name: 'Yash Rana',
    title: 'COMPUTER SCIENCE AND ENGINEERING STUDENT',
    subtitle: 'Building digital experiences',
    tagline: 'I craft performant, accessible, and delightful web applications.',
    ctaText: 'View Projects',
    ctaLink: '#projects',
  },

  about: {
    title: 'About Me',
    description: [
      'I\'m a passionate developer with over 2 years of experience building games and web applications.',
      'I love creating tools that solve real problems and delight users.',
      'When I\'m not coding, you\'ll find me exploring new technologies, contributing to open source, or gaming.',
    ],
    stats: [
      { label: 'Years Experience', value: '2+' },
      { label: 'Projects Completed', value: '20+' },
      { label: 'Technologies', value: '15+' },
      { label: 'Coffee Consumed', value: '∞' },
    ],
  },

  skills: [
    // Frontend
    { name: 'React', level: 90, category: 'frontend', icon: 'code' },
    { name: 'TypeScript', level: 85, category: 'frontend', icon: 'code' },
    { name: 'Next.js', level: 85, category: 'frontend', icon: 'code' },
    { name: 'Tailwind CSS', level: 90, category: 'frontend', icon: 'palette' },
    { name: 'Framer Motion', level: 80, category: 'frontend', icon: 'move' },
    { name: 'Vue.js', level: 70, category: 'frontend', icon: 'code' },
    // Backend
    { name: 'Node.js', level: 85, category: 'backend', icon: 'server' },
    { name: 'PostgreSQL', level: 80, category: 'backend', icon: 'database' },
    { name: 'MongoDB', level: 75, category: 'backend', icon: 'database' },
    { name: 'GraphQL', level: 70, category: 'backend', icon: 'git-branch' },
    { name: 'Python', level: 90, category: 'backend', icon: 'globe' },
    // Tools
    { name: 'Git', level: 90, category: 'tools', icon: 'git-branch' },
    { name: 'Docker', level: 75, category: 'tools', icon: 'box' },
    { name: 'AWS', level: 70, category: 'tools', icon: 'cloud' },
    { name: 'CI/CD', level: 80, category: 'tools', icon: 'refresh-cw' },
    { name: 'Testing', level: 75, category: 'tools', icon: 'check-circle' },
  ],

  projects: [
    {
      title: 'Project One',
      description: 'Pulsehire - a self healing scraper that automatically adapts to changes in website structure. Built with Next.js, Python, and Web Scraping.',
      techStack: ['Next.js', 'Python', 'Web Scraping', 'HTML, CSS, JavaScript'],
      githubUrl: 'https://github.com/demonlorddio/pulsehire',
      liveUrl: 'https://pulsehire-60eq9s1pk-mpreg67.vercel.app/',
      featured: true,
    },
    {
      title: 'Project Two',
      description: 'A private discord bot dashboard that allows users to manage my bot settings and view analytics. Built with TypeScript, Node.js, and JavaScript.',
      techStack: ['TypeScript', 'Node.js', 'JavaScript', 'python'],
      githubUrl: 'https://github.com/demonlorddio/dio-sama-bot-dashboard',
      liveUrl: 'https://dio-sama-bot-dashboard.vercel.app/',
      featured: true,
    },
    {
      title: 'Project Three',
      description: 'Some python coded games that I made for fun. Built with Python, pygame, and panda3d.',
      techStack: ['Python', 'pygame', 'panda3d'],
      githubUrl: 'https://github.com/demonlorddio/game',
      featured: false,
    },
  ],

  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'Tech Company',
      period: '2022 - Present',
      description: 'Leading frontend architecture for core product. Mentoring junior developers and establishing best practices.',
      technologies: ['React', 'TypeScript', 'GraphQL', 'AWS'],
    },
    {
      role: 'Software Engineer',
      company: 'Startup Inc',
      period: '2020 - 2022',
      description: 'Built and maintained multiple customer-facing features. Implemented CI/CD pipelines and improved performance by 40%.',
      technologies: ['Vue.js', 'Node.js', 'PostgreSQL', 'Docker'],
    },
  ],

  socialLinks: [
    {
      label: 'GitHub',
      url: 'https://github.com/demonlorddio',
      icon: 'github',
      description: 'View my repositories and contributions',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/yash-rana-096741313/',
      icon: 'linkedin',
      description: 'Connect with me professionally',
    },
    {
      label: 'Twitter',
      url: 'https://twitter.com/yourusername',
      icon: 'twitter',
      description: 'Follow my thoughts and updates',
    },
    {
      label: 'Email',
      url: 'yashranadmt@gmail.com',
      icon: 'mail',
      description: 'Send me a message',
    },
    {
      label: 'Discord',
      url: 'https://discord.gg/utentR3zMN',
      icon: 'discord',
      description: 'Join my community',
    },
  ],

  footer: {
    copyright: '2024 Your Name. All rights reserved.',
    madeWith: 'Built with Next.js, Tailwind CSS, and Framer Motion',
  },

  music: {
    enabled: true,
    tracks: [
      {
        title: 'Ambient Track 1',
        artist: 'Artist Name',
        src: '/music/track1.mp3',
        cover: '/music/cover1.jpg',
      },
      {
        title: 'Ambient Track 2',
        artist: 'Artist Name',
        src: '/music/track2.mp3',
        cover: '/music/cover2.jpg',
      },
    ],
    autoPlay: false,
    volume: 0.3,
  },

  effects: {
    particlesEnabled: true,
    customCursorEnabled: true,
    reducedMotion: false,
  },
};