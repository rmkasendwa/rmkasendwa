import { useTranslation } from '@/i18n/provider';
import ProjectMockup from '@/app/project-mockup';
import Link from 'next/link';
import { selectedWork, openSourceTools } from '@/content/profile';
import { extraProjects } from '@/content/extraProjects';

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section className="reference-section section-wrap" id="projects">
      <div className="section-heading">
        <h2>
          {t('projects.heading')} <em>{t('projects.emphasis')}</em>
        </h2>
        <p>{t('projects.intro')}</p>
      </div>

      <div className="reference-project-grid">
        {selectedWork.slice(0, 5).map((project) => (
          <article className="reference-project" key={project.name}>
            <div className="project-preview">
              <ProjectMockup
                translate={t}
                name={project.name}
                label={t('projects.image', { name: project.name })}
              />
            </div>

            <div className="project-details">
              <div className="project-category-line">{t(project.category)}</div>
              <h3>{project.name}</h3>
              <p>{t(project.description)}</p>
              <ul>
                {project.technologies
                  .slice(0, 4)
                  .map((tech) => (typeof tech === 'string' ? tech : t(tech.label)))
                  .map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
              </ul>

              <Link
                className="project-action"
                href={
                  project.href ||
                  `/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
                }
              >
                {t('projects.details')}
              </Link>
            </div>
          </article>
        ))}
      </div>
      <h3 className="subheading">{t('projects.recent')}</h3>
      <div className="more-projects">
        {selectedWork.slice(5).map((p) => (
          <Link key={p.name} href={`/projects/${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
            <ProjectMockup
              translate={t}
              name={p.name}
              label={t('projects.image', { name: p.name })}
            />
            <strong>{p.name}</strong>
            <span>{t(p.description)}</span>
          </Link>
        ))}
        {extraProjects.map((project) => (
          <a href={project.href} key={project.name} target="_blank" rel="noopener noreferrer">
            <ProjectMockup
              translate={t}
              name={project.name}
              label={t('projects.image', { name: project.name })}
            />
            <strong>{project.name}</strong>
            <span>{t(project.detail)}</span>
          </a>
        ))}
        {openSourceTools.map((tool) => (
          <div key={tool.name}>
            <ProjectMockup
              translate={t}
              name={tool.name}
              label={t('projects.image', { name: tool.name })}
            />
            <strong>{tool.name}</strong>
            <span>{t(tool.description)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
