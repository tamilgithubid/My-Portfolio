import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { experience, profile, projects, skillGroups } from '../../lib/portfolio';

const prompts = ['What did you build for Zilogue?', 'What are your technical skills?', 'What is your experience?'];

const messagesIntro = {
  speaker: 'Portfolio',
  text: "Ask about Tamilarasan's experience, skills, or a project by name.",
};

function answerQuestion(question: string): string {
  const query = question.toLowerCase();
  const project = projects.find(({ name, id }) => query.includes(name.toLowerCase()) || query.includes(id));
  if (project) {
    return `${project.name} · ${project.role}\n${project.summary}\nStack: ${project.stack.join(', ')}.`;
  }
  if (/stripe|razorpay|payment/.test(query)) {
    return 'Tamilarasan has experience integrating Stripe and Razorpay payment gateways.';
  }
  if (/\b(contact|email|available|availability|hire|freelance|location)\b/.test(query)) {
    return `Tamilarasan is based in ${profile.location}. You can find his LinkedIn profile in the contact section.`;
  }
  if (/\b(skills?|stack|tools|technologies)\b/.test(query)) {
    return skillGroups.map(({ title, skills }) => `${title}: ${skills.slice(0, 5).join(', ')}`).join('\n');
  }
  if (/\b(rag|retrieval)\b/.test(query)) {
    return `At ${experience.company}, Tamilarasan developed production RAG pipelines that improved chatbot accuracy by ${experience.achievements.rag.value}.`;
  }
  if (/\b(experience|roles?|leadership|mentor|team)\b/.test(query)) {
    const achievements = Object.values(experience.achievements).map(({ value, label, detail }) => `${value} ${label.toLowerCase()}. ${detail}`);
    return `${profile.name} is a ${experience.role} at ${experience.company} (${experience.start.label} – Present).\n${achievements.join('\n')}`;
  }
  if (/\b(projects?|work)\b/.test(query)) {
    return `Projects include ${projects.map(({ name }) => name).join(', ')}. Ask about any of them by name.`;
  }
  return "Try a project name, such as Zilogue or Flex UI, or ask about his experience and skills.";
}

export default function AiChatbot() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([messagesIntro]);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);

  function ask(value: string) {
    const text = value.trim();
    if (!text) return;

    setMessages((previous) => [
      ...previous,
      { speaker: 'You', text },
      { speaker: 'Portfolio', text: answerQuestion(text) },
    ]);
    setQuestion('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(question);
  }

  return (
    <div className="portfolio-chat">
      <div className="chat-prompts" aria-label="Suggested questions">
        {prompts.map((prompt) => (
          <button type="button" className="button button-outline" key={prompt} onClick={() => ask(prompt)}>
            {prompt}
          </button>
        ))}
      </div>
      <div className="chat-log" role="log" aria-label="Conversation" tabIndex={0} ref={log}>
        {messages.map(({ speaker, text }, index) => (
          <p key={index}><strong>{speaker}</strong>{text}</p>
        ))}
      </div>
      <form onSubmit={submit} className="chat-form">
        <label htmlFor="portfolio-question">Your question</label>
        <div>
          <input id="portfolio-question" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={250} required />
          <button type="submit" className="button button-primary">Ask</button>
        </div>
      </form>
      <a href="#contact" className="text-link" onClick={(event) => event.currentTarget.closest('dialog')?.close()}>
        Contact Tamilarasan <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  );
}
