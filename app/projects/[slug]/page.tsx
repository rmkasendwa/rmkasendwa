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
  const { slug } = await params;
  const project = selectedWork.find((p) => slugify(p.name) === slug);
  if (!project) notFound();
  const insight = projectInsights[project.name];
  return (
    <main className="section-wrap project-case">
      <Link className="detail-nav-link" href="/#projects">
        <NavigationArrow /> All projects
      </Link>
      <p className="project-category-line">{project.category}</p>
      <h1>{project.name}</h1>
      <p className="case-lead">{project.description}</p>
      <div className="case-preview">
        <ProjectMockup name={project.name} />
        <small>Illustrative product preview</small>
      </div>
      {insight && (
        <section>
          <h2>Product context</h2>
          <p>{insight.context}</p>
        </section>
      )}
      <section>
        <h2>My contribution</h2>
        <p>{project.contribution}</p>
      </section>
      {insight && (
        <section>
          <h2>Engineering focus</h2>
          <div className="case-focus">
            {insight.focus.map((item) => (
              <article key={item}>{item}</article>
            ))}
          </div>
        </section>
      )}
      <section>
        <h2>Technology stack</h2>
        <div className="skill-tags">
          {project.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      {project.href && (
        <Link className="detail-nav-link" href={project.href}>
          Read the full case study <NavigationArrow direction="right" />
        </Link>
      )}
    </main>
  );
}
