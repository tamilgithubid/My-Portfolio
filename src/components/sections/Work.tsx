import { ArrowUpRight } from 'lucide-react';
import { additionalProjects, featuredProjects, zilogue, zilogueWorkflow } from '../../lib/portfolio';
import type { Project } from '../../lib/portfolio';

function ProjectLinks({ links }: Pick<Project, 'links'>) {
  if (!links?.length) return null;

  return (
    <div className="project-links">
      {links.map(({ href, label }) => (
        <a key={href} href={href} className="text-link">
          {label} <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" id={project.id}>
      <p className="technical-label">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-role">{project.role}</p>
      <p>{project.summary}</p>
      <ul className="tags" aria-label={`${project.name} stack`}>
        {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
      <ProjectLinks links={project.links} />
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <h2 id="work-title">Selected work</h2>
        <article id={zilogue.id} className="feature-card">
          <div className="feature-copy">
            <p className="technical-label">{zilogue.category}</p>
            <h3>{zilogue.name}</h3>
            <p className="project-role">{zilogue.role}</p>
            <p>{zilogue.summary}</p>
            <ul className="tags" aria-label="Zilogue stack">
              {zilogue.stack.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <ProjectLinks links={zilogue.links} />
          </div>
          <div className="feature-workflow">
            <h4>How the voice workflow fits together</h4>
            <ol>
              {zilogueWorkflow.map(({ title, detail }) => (
                <li key={title}><strong>{title}</strong><p>{detail}</p></li>
              ))}
            </ol>
          </div>
        </article>
        <div className="project-grid">
          {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <div className="additional-projects">
          <h3>More projects</h3>
          <div className="project-grid">
            {additionalProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
