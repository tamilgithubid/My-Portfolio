import { ArrowDown, MapPin, MessageSquareText } from 'lucide-react';
import { profile } from '../../lib/portfolio';

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-name">{profile.name}</p>
          <h1 id="hero-title">{profile.title}</h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="actions">
            <a className="button button-primary" href="#work">
              View projects <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="button button-outline" href="#contact">
              Contact me <MessageSquareText size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-location"><MapPin size={16} aria-hidden="true" />{profile.location}</p>
        </div>
        <div className="hero-portrait">
          <img src={profile.portrait} alt="Portrait of Tamilarasan S" width="585" height="1024" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
