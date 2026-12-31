import { useState } from 'react';
import './ProjectsBody.css';
import LabelTags from '../LabelTags/LabelTags';
import SearchFields from '../SearchFields/SearchFields';

function ProjectsBody({ projects }) {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    [project.title, project.description, ...project.tags]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery)
  );

  return (
    <div className="projects-body">
      <SearchFields value={query} onChange={setQuery} placeholder="Search projects" />
      {filteredProjects.map((project, index) => (
        <article className="project" key={project.link ?? `${project.title}-${index}`}>
          <h3 className="project-title">
            <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
              <span>{project.title}</span>
              <svg className="project-link-icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M9 2h5v5M14 2 7 9" />
                <path d="M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4" />
              </svg>
            </a>
          </h3>
          <p className="project-description">{project.description}</p>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <LabelTags key={tag} label={tag} color={project.tagColor} />
            ))}
          </div>
          <hr className="project-separator" />
        </article>
      ))}
    </div>
  );
}

export default ProjectsBody;
