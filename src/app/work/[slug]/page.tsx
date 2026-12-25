import { notFound } from 'next/navigation';
import { projects } from '@/data/content';
import { PageShell } from '@/components/page-shell';
import { CaseStudy } from '@/components/case-study';
import { pageMetadata, StructuredData } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();
  return pageMetadata(`/work/${slug}/`, project.title, project.description);
}
export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(project => project.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  return <><PageShell active="Work" overField><CaseStudy project={project} next={projects[(index + 1) % projects.length]} /></PageShell><StructuredData route={`/work/${slug}/`} title={project.title} description={project.description} /></>;
}
