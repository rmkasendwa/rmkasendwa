import { selectedWork } from '@/content/profile';
import { notFound } from 'next/navigation';
import Link from 'next/link';
const slugify=(name:string)=>name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
export function generateStaticParams(){return selectedWork.map(p=>({slug:slugify(p.name)}));}
export default async function Project({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const project=selectedWork.find(p=>slugify(p.name)===slug); if(!project)notFound();
 return <main className="section-wrap project-case"><Link href="/#projects">← All projects</Link><p className="project-category-line">{project.category}</p><h1>{project.name}</h1><p className="case-lead">{project.description}</p><section><h2>My contribution</h2><p>{project.contribution}</p></section><section><h2>Technology stack</h2><div className="skill-tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div></section>{project.href&&<Link href={project.href}>Read the full case study →</Link>}</main>;
}
