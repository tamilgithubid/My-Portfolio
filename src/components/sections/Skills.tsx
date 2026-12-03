import { currentlyLearning, skillGroups, workingKnowledge } from '../../lib/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title">Technical skills</h2>
        <div className="skill-grid">
          {skillGroups.map(({ title, skills }) => (
            <article key={title} className="skill-card">
              <h3>{title}</h3>
              <ul className="tags" aria-label={title}>
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="project-grid development">
          <div>
            <h3>Working knowledge</h3>
            <ul className="responsibilities">
              {workingKnowledge.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
          <div>
            <h3>Currently learning</h3>
            <ul className="responsibilities">
              {currentlyLearning.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
