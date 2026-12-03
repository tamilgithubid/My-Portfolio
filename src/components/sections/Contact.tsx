import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../lib/portfolio';

export default function Contact() {
  return (
    <footer id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>Connect with me on LinkedIn about engineering roles and project inquiries.</p>
        </div>
        <div className="actions">
          <a className="button button-primary" href={profile.linkedin}>
            LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="button button-outline" href={profile.github}>
            GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
