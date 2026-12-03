// Data Adapter for abstracting API calls.

export interface HeatmapContribution {
  date: string;
  count: number;
}

export const getHeatmapData = async (): Promise<HeatmapContribution[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data: HeatmapContribution[] = [];
      const today = new Date();
      for (let i = 89; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        
        const isWeekend = d.getDay() === 0 || d.getDay() === 6;
        let maxCount = isWeekend ? 3 : 10;
        
        if (i < 14) maxCount += 5;

        data.push({
          date: d.toISOString().split('T')[0],
          count: Math.floor(Math.random() * maxCount)
        });
      }
      resolve(data);
    }, 200);
  });
};

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export const getServices = async (): Promise<Service[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 'frontend',
          title: 'Frontend Architecture',
          icon: 'LayoutTemplate',
          description: 'Pixel-perfect, high-performance UIs built with React and Next.js. Specializing in component-driven architecture, complex state management, and buttery-smooth GSAP animations.',
          features: ['React & Next.js', 'Tailwind & Shadcn UI', 'GSAP Motion Design']
        },
        {
          id: 'genai',
          title: 'GenAI & RAG Engineering',
          icon: 'BrainCircuit',
          description: 'Architecting intelligent AI pipelines. Integrating LLMs with proprietary data using LangChain, Vector Databases, and advanced prompt engineering.',
          features: ['LangChain & LLMs', 'RAG Pipelines', 'Vector Databases']
        },
        {
          id: 'backend',
          title: 'Scalable Backend APIs',
          icon: 'Server',
          description: 'Robust server-side logic and microservices using Python. Building scalable REST APIs and WebSocket endpoints for real-time applications.',
          features: ['Python & FastAPI', 'Microservices', 'Real-time WebSockets']
        }
      ]);
    }, 200);
  });
};

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
}

export const getTestimonials = async (): Promise<Testimonial[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 't1',
          name: 'Sarah Jenkins',
          role: 'Product Manager',
          company: '10xScale.ai',
          text: 'Tamilarasan is an exceptional engineer. He took our AI-powered CRM from concept to a production-ready application serving 10,000+ users. His ability to bridge complex backend GenAI logic with beautiful frontend UI is rare.'
        },
        {
          id: 't2',
          name: 'David Chen',
          role: 'Engineering Lead',
          company: 'Industry-Pilot',
          text: 'Leading a cross-functional team, Tamil delivered our Ed-Tech platform ahead of schedule. The Flex UI component registry he built completely transformed how fast our team can ship features.'
        },
        {
          id: 't3',
          name: 'Priya Sharma',
          role: 'CEO',
          company: 'Wonder-AI',
          text: 'I was blown away by the real-time websocket integration in the map chatbot Tamil built. The latency is incredible, and the UX is world-class.'
        }
      ]);
    }, 200);
  });
};

export interface Insight {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
}

export const getInsights = async (): Promise<Insight[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 'i1',
          title: 'Architecting Production RAG Pipelines with LangChain',
          category: 'GenAI',
          date: 'May 12, 2026',
          readTime: '8 min read'
        },
        {
          id: 'i2',
          title: 'Optimizing Next.js App Router for Core Web Vitals',
          category: 'Frontend',
          date: 'April 28, 2026',
          readTime: '6 min read'
        },
        {
          id: 'i3',
          title: 'Real-time WebSockets with FastAPI: A Deep Dive',
          category: 'Backend',
          date: 'March 15, 2026',
          readTime: '10 min read'
        },
        {
          id: 'i4',
          title: 'Building a Shadcn-inspired Component Registry',
          category: 'Architecture',
          date: 'February 04, 2026',
          readTime: '7 min read'
        }
      ]);
    }, 200);
  });
};
