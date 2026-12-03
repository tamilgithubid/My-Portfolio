export const profile = {
  name: 'Tamilarasan S',
  title: 'Senior Full Stack AI Engineer',
  location: 'Hyderabad, India',
  github: 'https://github.com/Tamil10x',
  linkedin: 'https://www.linkedin.com/in/tamil-arasan-769b88247/',
  portrait: '/images/tamil-avatar.jpg',
  summary: 'I build production SaaS and AI applications, from React and Next.js interfaces to Python APIs, RAG pipelines, and real-time voice agents.',
};

export const experience = {
  company: '10xScale.ai',
  role: 'Senior Software Engineer – Full Stack & AI',
  start: { date: '2022-11', label: 'November 2022' },
  achievements: {
    saas: { value: '10,000+', label: 'SaaS users served', detail: 'Led React.js, Next.js, and Tailwind CSS development for SaaS applications.' },
    frontend: { value: '30%', label: 'Faster frontend delivery', detail: 'Architected Flex UI components to speed up feature delivery.' },
    rag: { value: '40%', label: 'Higher chatbot accuracy', detail: 'Developed production RAG pipelines.' },
  },
  responsibilities: [
    'Integrated chatbots, voice agents, and résumé optimization using LangChain, OpenAI, and Claude.',
    'Built FastAPI and Flask services and streamed real-time AI responses with WebSockets.',
    'Deployed Docker services to AWS and Azure using GitHub Actions.',
    'Managed teams of 5+ developers, reviewed code, and mentored junior React developers.',
  ],
};

export const education = {
  degree: 'B.Sc. Computer Science',
  institution: 'Government Arts and Science College, Coimbatore',
  year: '2023',
};

export const certifications = [
  'AWS Certified Cloud Practitioner',
  'Microsoft Azure Fundamentals (AZ-900)',
];

export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind CSS',
      'shadcn/ui', 'Storybook', 'Figma', 'Responsive design', 'Component architecture',
    ],
  },
  {
    title: 'Backend & architecture',
    skills: [
      'Python', 'FastAPI', 'Flask', 'Django', 'REST APIs', 'GraphQL', 'WebSockets',
      'Async processing', 'Microservices', 'Event-driven architecture', 'System design',
    ],
  },
  {
    title: 'Generative AI & RAG',
    skills: [
      'LLMs', 'OpenAI API', 'Claude API', 'LangChain', 'Hugging Face', 'Prompt engineering',
      'Embeddings', 'Vector databases', 'Model Context Protocol', 'Conversational AI',
    ],
  },
  {
    title: 'Real-time voice AI',
    skills: [
      'Twilio', 'LiveKit', 'LiveKit Agents', 'WebRTC', 'Silero VAD', 'Google Speech-to-Text v2',
      'Vertex AI', 'Gemini 2.5 Flash', 'Google Cloud TTS (Chirp3-HD)',
    ],
  },
  {
    title: 'Data & cloud',
    skills: [
      'PostgreSQL', 'MongoDB', 'Redis', 'Typesense', 'Firebase', 'AWS', 'Azure', 'Docker',
      'Kubernetes', 'Git', 'GitHub Actions', 'CI/CD',
    ],
  },
  {
    title: 'Payments, mobile & testing',
    skills: [
      'Stripe integration', 'Razorpay integration', 'Flutter', 'React Native', 'Dart',
      'Pytest', 'Vitest', 'Cypress', 'Postman', 'Agile / Scrum', 'Code review',
    ],
  },
];

export const workingKnowledge = [
  'ML and NLP with NumPy, pandas, scikit-learn, PyTorch, NLTK, and spaCy',
  'API testing and security with OAuth 2.0, JWT, RBAC, and tenant isolation',
  'Multimodal AI across text, image, audio, and video',
];

export const currentlyLearning = [
  'Agentic AI with LangGraph and the OpenAI Agents SDK',
  'Advanced retrieval with Qdrant, Pinecone, pgvector, and reranking',
  'LLMOps and evaluation with RAGAS, DeepEval, and LangSmith',
  'Advanced Python, LLM serving, and background job processing',
];

interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  role: string;
  summary: string;
  stack: string[];
  links?: ProjectLink[];
}

export const zilogue: Project = {
  id: 'zilogue',
  name: 'Zilogue',
  category: 'AI hiring & voice AI',
  role: 'Contributor',
  summary: 'Implemented calling, transcription, AI co-pilot assistance, and interview credit controls for an AI hiring platform.',
  stack: ['React', 'TypeScript', 'Python / FastAPI', 'Twilio', 'LiveKit', 'PostgreSQL', 'Redis'],
  links: [{ label: 'Zilogue product site', href: 'https://www.zilogue.com/' }],
};

export const zilogueWorkflow = [
  { title: 'Phone screening', detail: 'Twilio, LiveKit Agents, WebRTC, and Silero VAD support the call and voice pipeline.' },
  { title: 'Speech transcription', detail: 'Google Speech-to-Text v2 transcribes calls. Google Cloud TTS (Chirp3-HD) handles synthesis.' },
  { title: 'Recruiter co-pilot', detail: 'The phone-screening agent summarizes CVs, job requirements, and transcripts, then suggests follow-up questions. The voice stack uses Gemini 2.5 Flash via Vertex AI.' },
];

export const featuredProjects: Project[] = [
  {
    id: 'hire10x',
    name: 'Hire10x.ai',
    category: 'AI hiring platform',
    role: 'Main Contributor',
    summary: 'Developed interfaces and FastAPI services for LLM-driven candidate screening, résumé parsing, and job matching.',
    stack: ['React.js', 'Next.js', 'FastAPI', 'LLMs'],
    links: [{ label: 'Hire10x product site', href: 'https://10xscale.ai/hire10x/' }],
  },
  {
    id: 'flex-ui',
    name: 'Flex UI',
    category: 'Component registry',
    role: 'Independent Project',
    summary: 'Created a shadcn/ui-inspired registry for discovering, installing, and customizing reusable React components.',
    stack: ['React', 'Next.js', 'shadcn/ui'],
    links: [
      { label: 'Browse Flex UI components', href: 'https://flex-ui-wine.vercel.app/docs/components' },
      { label: 'Flex UI source code', href: 'https://github.com/tamilgithubid/flex-ui' },
    ],
  },
];

export const additionalProjects: Project[] = [
  {
    id: 'resume-builder',
    name: 'Resume Builder',
    category: 'Conversational AI',
    role: 'Core Developer',
    summary: 'Implemented features that tailor résumés to ATS criteria and job descriptions.',
    stack: ['React.js', 'FastAPI', 'LangChain'],
  },
  {
    id: 'wonder-ai',
    name: 'Wonder-AI',
    category: 'AI chatbot with maps',
    role: 'Independent Project',
    summary: 'Designed a chatbot with map integration, streaming responses, LLM context memory, and location-based services.',
    stack: ['Next.js', 'WebSockets', 'LLMs'],
  },
  {
    id: 'ai-voice-agent',
    name: 'AI Voice Agent',
    category: 'Voice automation',
    role: 'Independent Project',
    summary: 'Automated email and WhatsApp communication with a Python-based LLM voice agent.',
    stack: ['Python', 'LLMs', 'Async processing', 'Webhooks'],
  },
  {
    id: 'industry-pilot',
    name: 'Industry-Pilot',
    category: 'EdTech platform',
    role: 'Project Lead',
    summary: 'Directed development, Agile sprints, onboarding, and content delivery for a platform for beginner developers.',
    stack: ['React.js', 'Python', 'Microservices'],
    links: [{ label: 'Industry-Pilot product site', href: 'https://10xscale.ai/IndustryPilot/' }],
  },
  {
    id: 'industry-pilot-mobile',
    name: 'Industry-Pilot Mobile App',
    category: 'Mobile EdTech',
    role: 'Project Lead',
    summary: 'Coordinated Flutter development across IndustryPilot, CareerPilot, and TaskPilot, designed APIs, and managed iOS and Android deployment.',
    stack: ['Flutter', 'API design', 'iOS', 'Android'],
    links: [
      { label: 'Industry-Pilot on Google Play', href: 'https://play.google.com/store/apps/details?id=ai.tenxscale.industrypilot' },
    ],
  },
  {
    id: 'virtual-try-on',
    name: 'Virtual Try-On',
    category: 'AI retail',
    role: 'Backend Developer',
    summary: 'Integrated computer vision and real-time image processing into REST APIs for virtual clothing try-on.',
    stack: ['Computer vision', 'Image processing', 'REST APIs'],
  },
  {
    id: '10xscale-website',
    name: '10xScale.ai',
    category: 'Company website',
    role: 'Project Lead',
    summary: 'Delivered a website showcasing products and learner engagement tools.',
    stack: ['Next.js', 'Python'],
    links: [{ label: '10xScale.ai company site', href: 'https://10xscale.ai/' }],
  },
];

export const projects = [zilogue, ...featuredProjects, ...additionalProjects];
