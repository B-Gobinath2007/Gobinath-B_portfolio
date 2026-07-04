export const personalInfo = {
  name: 'Gobinath B',
  roles: [
    'AI Engineer',
    'Full Stack Developer',
    'Machine Learning Enthusiast',
    'Software Developer',
  ],
  location: 'Chennai, Tamil Nadu, India',
  email: 'gopinath2112007@gmail.com',
  phone: '+91 9080135855',
  linkedin: 'https://linkedin.com/in/gobinath-b-08a596326',
  github: 'https://github.com/B-Gobinath2007',
  about: `I am a passionate Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building intelligent systems, full-stack web applications, and innovative software solutions. My goal is to become a highly skilled Software Engineer and AI Engineer while continuously learning modern technologies.`,
  summary: `Motivated Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, seeking a Software Developer role where I can apply programming skills, develop innovative solutions, and grow in a professional environment.`,
}

export const skills = [
  {
    category: 'Programming',
    icon: '⌨️',
    items: [
      { name: 'Python', level: 88 },
      { name: 'Java', level: 72 },
      { name: 'JavaScript', level: 82 },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    items: [
      { name: 'React.js', level: 85 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    items: [
      { name: 'Node.js', level: 78 },
      { name: 'Express.js', level: 75 },
      { name: 'REST APIs', level: 80 },
    ],
  },
  {
    category: 'Database',
    icon: '🗄️',
    items: [
      { name: 'MongoDB', level: 76 },
      { name: 'MySQL', level: 72 },
    ],
  },
  {
    category: 'AI & ML',
    icon: '🤖',
    items: [
      { name: 'Machine Learning', level: 82 },
      { name: 'Deep Learning', level: 74 },
      { name: 'NLP', level: 78 },
      { name: 'Generative AI', level: 80 },
    ],
  },
  {
    category: 'Dev Tools',
    icon: '🛠️',
    items: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Docker', level: 65 },
      { name: 'n8n Automation', level: 75 },
      { name: 'Postman', level: 80 },
    ],
  },
]

export const projects = [
  {
    id: 1,
    icon: '🛡️',
    title: 'Sentinel AI',
    subtitle: 'Cybersecurity Threat Detection System',
    description:
      'An intelligent cybersecurity platform capable of detecting suspicious activities using AI and NLP. Features real-time threat prediction, TPS scoring, webhook integration, and n8n automation workflows.',
    features: [
      'Intelligent Intrusion Detection',
      'Threat Prediction Engine',
      'TPS Scoring System',
      'Webhook Integration',
      'n8n Automation',
      'Secure Monitoring Dashboard',
    ],
    stack: ['Python', 'Machine Learning', 'NLP', 'Cybersecurity', 'n8n'],
    github: 'https://github.com/B-Gobinath2007/sentinel_ai',
    color: 'from-purple-600 to-purple-800',
  },
  {
    id: 2,
    icon: '📍',
    title: 'LocaMinder',
    subtitle: 'Location-Based Reminder App',
    description:
      'A smart GPS reminder application that automatically notifies users when they reach predefined locations. Features interactive maps, real-time notifications, and secure JWT authentication.',
    features: [
      'GPS Location Tracking',
      'Interactive Map Interface',
      'JWT Authentication',
      'Reminder Management',
      'Real-Time Notifications',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'JWT', 'Leaflet', 'Axios'],
    github: 'https://github.com/B-Gobinath2007/location-remainder-app',
    color: 'from-violet-600 to-purple-700',
  },
]

export const experience = [
  {
    role: 'Artificial Intelligence Intern',
    company: 'Kaashiv InfoTech',
    period: 'June 2026 – Present',
    type: 'Current',
    tasks: [
      'Developing AI and Machine Learning solutions for real-world problems',
      'Improving model accuracy through data preprocessing and feature engineering',
      'Performing model evaluation with industry-standard metrics',
      'Working on end-to-end AI application pipelines',
      'Applying NLP techniques on production datasets',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'PK Placement Services Ltd',
    period: 'January 2026 – March 2026',
    type: 'Completed',
    tasks: [
      'Developed responsive web pages using React and modern CSS frameworks',
      'Integrated REST APIs with backend Node.js services',
      'Contributed to full-stack MERN development workflow',
      'Participated in code reviews and agile sprint planning',
    ],
  },
]

export const education = [
  {
    degree: 'B.E. Computer Science & Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'Sri Sairam Institute of Technology',
    location: 'Chennai',
    grade: 'CGPA: 8.5',
    year: 'Expected 2028',
    icon: '🎓',
  },
  {
    degree: 'Higher Secondary (12th)',
    specialization: 'Science Stream',
    institution: 'Govt. Higher Secondary School, Sowdhapuram',
    location: 'Namakkal',
    grade: '90.1%',
    year: '2024',
    icon: '📚',
  },
  {
    degree: 'SSLC (10th Standard)',
    specialization: '',
    institution: 'Govt. High School, Mampalayam',
    location: 'Namakkal',
    grade: '91.2%',
    year: '2022',
    icon: '🏫',
  },
]

export const certifications = [
  {
    id: 'udemy',
    title: 'Adobe Firefly – Master Generative AI Art Content Creation',
    org: 'Udemy',
    date: 'January 21, 2026',
    duration: '5.5 hours',
    imgKey: 'cert_udemy',
    badge: '🎨',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'cisco',
    title: 'Networking Devices and Initial Configuration',
    org: 'Cisco Networking Academy',
    date: 'December 15, 2025',
    duration: 'Professional Cert',
    imgKey: 'cert_cisco',
    badge: '🌐',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    id: 'unstop',
    title: 'Learn Data Interpretation',
    org: 'Unstop',
    date: '2025',
    duration: 'Certificate of Completion',
    imgKey: 'cert_unstop',
    badge: '📊',
    color: 'from-violet-500 to-purple-700',
  },
]
