import { experience, profile } from '../../lib/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container experience-layout">
        <div>
          <h2 id="experience-title">Experience</h2>
          <p className="technical-label"><time dateTime={experience.start.date}>{experience.start.label}</time> – Present</p>
          <h3>{experience.company}</h3>
          <p className="experience-role">{experience.role}</p>
          <p className="muted">{profile.location}</p>
        </div>
        <div>
          <ul className="achievement-list">
            {Object.values(experience.achievements).map(({ value, label, detail }) => (
              <li key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
          <ul className="responsibilities">
            {experience.responsibilities.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
