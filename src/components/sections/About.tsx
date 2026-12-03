import { certifications, education } from '../../lib/portfolio';

export default function About() {
  return (
    <section id="about" className="section credentials" aria-labelledby="credentials-title">
      <div className="container">
        <h2 id="credentials-title">Education &amp; certifications</h2>
        <div className="project-grid">
          <div>
            <h3>{education.degree}</h3>
            <p>{education.institution} · <time dateTime={education.year}>{education.year}</time></p>
          </div>
          <ul>
            {certifications.map((certification) => <li key={certification}>{certification}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
