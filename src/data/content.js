// All editable site content lives here, taken from resume_syed_wajahat.pdf.
// GitHub and LinkedIn are not in the resume, so those two links are still TODO placeholders.

export const profile = {
  name: 'Syed Wajahat Naqvi',
  location: 'Lahore, Pakistan',
  phone: '0309-9073216',
  email: 'syedwajahat343@gmail.com',
  titles: [
    'AI Engineer',
    'Deep Learning Engineer',
    'Generative AI Developer',
    'Full-Stack Developer',
  ],
  experienceYears: '2+',
  intro:
    'AI Engineer and Full-Stack Developer with 2+ years of experience in Generative AI, Deep Learning, LLMs and modern web development.',
  summary: [
    'AI Engineer and Full-Stack Developer with 2+ years of experience in Generative AI, Deep Learning, LLMs, and modern web development.',
    'Skilled in setting up and managing GPU-accelerated AI servers (NVIDIA RTX 3090/5090), integrating and deploying AI models (including Ollama and RAG pipelines), preparing training datasets, and building end-to-end AI content generation pipelines.',
    'Proficient in Python, Django, FastAPI, React.js, and Next.js, with a strong focus on delivering scalable, production-ready AI and web solutions.',
  ],
  // TODO: replace with real profile links (not in the resume)
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
  cv: '/Syed_Wajahat_Naqvi_CV.pdf',
}

export const skills = [
  {
    group: 'AI & Deep Learning',
    items: [
      'Deep Learning',
      'Machine Learning',
      'Generative AI',
      'Model Training & Testing',
      'Dataset Preparation',
      'Prompt Engineering',
      'Voice Cloning',
      'Text-to-Image',
      'Text-to-Audio',
      'AI Video Generation',
    ],
  },
  { group: 'AI Tools', items: ['ComfyUI', 'XTTS', 'VITS', 'Ollama'] },
  {
    group: 'LLM & RAG',
    items: ['LLM Fundamentals', 'Retrieval-Augmented Generation (RAG)', 'Ollama', 'AI Model Integration'],
  },
  {
    group: 'Agentic AI',
    items: [
      'Agentic AI Fundamentals',
      'AI Agents',
      'Tool Calling',
      'Function Calling',
      'Agent Memory',
      'Reasoning',
      'Multi-Agent Systems',
    ],
  },
  { group: 'Programming Languages', items: ['Python', 'JavaScript', 'TypeScript'] },
  { group: 'Backend', items: ['Django', 'FastAPI', 'REST API Development', 'MySQL'] },
  { group: 'Frontend', items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Bootstrap 5'] },
  {
    group: 'DevOps & Infrastructure',
    items: ['Linux (Ubuntu)', 'SSH', 'NVIDIA GPU Server Setup & Management', 'Git', 'GitHub'],
  },
]

export const experience = [
  {
    role: 'AI Engineer & Full-Stack Developer',
    company: 'Gateway Technologies, Lahore',
    period: 'Jun 2024 – Present',
    points: [
      'Configured and managed AI servers on Ubuntu with NVIDIA RTX 3090/5090 GPUs for high-throughput model training, testing, and inference.',
      'Prepared and cleaned datasets for generative AI and voice-cloning models, improving training data quality and model accuracy.',
      'Built and optimized end-to-end image, audio, and video generation pipelines using ComfyUI, reducing manual workflow steps.',
      'Deployed voice generation and cloning models (XTTS, VITS) to produce realistic speech from text.',
      'Integrated LLMs locally using Ollama and built RAG-based solutions, applying LLM fundamentals to connect AI models with applications.',
      'Developed responsive web applications with React.js and Next.js, and backend REST APIs with Python, Django, FastAPI, and MySQL.',
      'Collaborated with cross-functional teams and managed version control via Git/GitHub to deliver AI and web solutions on schedule.',
    ],
  },
]

export const projects = [
  {
    title: 'AI Voice Cloning System',
    image: '/projects/voice-cloning.webp',
    points: [
      'Prepared audio datasets and trained voice generation models to produce realistic, natural-sounding speech from text using XTTS and VITS.',
    ],
    tags: ['XTTS', 'VITS', 'Dataset Preparation', 'Python'],
    link: '',
  },
  {
    title: 'AI Image & Video Generation Pipeline',
    image: '/projects/image-video-pipeline.jpg',
    points: [
      'Built end-to-end ComfyUI workflows to generate images and videos from text prompts, with GPU optimizations for faster inference.',
    ],
    tags: ['ComfyUI', 'Text-to-Image', 'AI Video Generation', 'NVIDIA GPU'],
    link: '',
  },
  {
    title: 'Law Firm Management System',
    image: '/projects/law-firm-system.jpg',
    points: [
      'Built and integrated RESTful APIs for case management, client records, appointments, and legal document management.',
      'Designed responsive, user-friendly interfaces for advocates, clients, and administrators.',
      'Implemented authentication, role-based access control, and secure data handling using Django REST Framework and JWT.',
      'Optimized database queries and backend performance for fast, reliable application response.',
    ],
    tags: ['React.js', 'Next.js', 'Python (Django)', 'MySQL'],
    link: '',
  },
]

export const education = [
  {
    degree: 'BS Computer Science',
    institution: 'Virtual University of Pakistan',
    period: '',
  },
]

export const languages = ['English', 'Urdu']
