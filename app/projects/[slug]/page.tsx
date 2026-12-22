import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import NavigationArrow from '../../navigation-arrow';
import { selectedWork } from '@/content/profile';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProjectMockup from '../../project-mockup';
import { projectInsights } from '@/content/project-insights';
import './case-study.css';

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function generateStaticParams() {
  return selectedWork.map((p) => ({ slug: slugify(p.name) }));
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const t = translator((await requestLanguage()).initialLocale);
  const { slug } = await params;
  const project = selectedWork.find((p) => slugify(p.name) === slug);
  if (!project) notFound();

  const insight = projectInsights[project.name];

  return (
    <main className="section-wrap project-case">
      <Link className="detail-nav-link" href="/#projects">
        <NavigationArrow /> {t('projects.all')}
      </Link>
      <p className="project-category-line">{t(project.category)}</p>
      <h1>{project.name}</h1>
      <p className="case-lead">{t(project.description)}</p>
      <div className="case-preview">
        <ProjectMockup
          translate={t}
          name={project.name}
          label={t('projects.image', { name: project.name })}
        />
        <small>{t('projects.preview')}</small>
      </div>
      {insight && (
        <section>
          <h2>{t('projects.context')}</h2>
          <p>{t(insight.context)}</p>
        </section>
      )}
      <section>
        <h2>{t('projects.contribution')}</h2>
        <p>{t(project.contribution)}</p>
      </section>
      {insight && (
        <section>
          <h2>{t('projects.focus')}</h2>
          <div className="case-focus">
            {insight.focus.map((item) => (
              <article key={item}>{t(item)}</article>
            ))}
          </div>
        </section>
      )}
      <section>
        <h2>{t('projects.stack')}</h2>
        <div className="skill-tags">
          {project.technologies
            .map((tech) => (typeof tech === 'string' ? tech : t(tech.label)))
            .map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
        </div>
      </section>
      {project.href && (
        <Link className="detail-nav-link" href={project.href}>
          {t('projects.study')} <NavigationArrow direction="right" />
        </Link>
      )}
    </main>
  );
}
