import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/desktop/site-shell";
import { Reveal } from "@/components/ui/motion";
import { TechBadge } from "@/components/ui/tech-icon";
import { caseStudies } from "@/data/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  const title = `${study.title} | Sarmad Hussain`;
  const url = `https://sarmadhussain.dev/projects/${slug}`;
  return {
    title, description: study.summary,
    alternates: { canonical: url },
    openGraph: { title, description: study.summary, url, type: "article" },
    twitter: { card: "summary_large_image", title, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return (
    <SiteShell>
      <article className="mx-auto w-full max-w-5xl space-y-5 px-4 pb-16 pt-24 sm:px-5 md:pb-20 md:pt-28">
        <Reveal>
          <header className="rounded-[1.5rem] border border-[#D4A373]/10 bg-[#FAEDCD]/80 p-5 shadow-xl shadow-[#D4A373]/10 backdrop-blur-xl md:rounded-[2rem] md:p-8">
            <Link href="/projects" className="text-sm font-medium text-[#8A5A2B] underline-offset-4 hover:underline">← All projects</Link>
            <p className="mt-5 text-sm font-medium text-[#8A5A2B]">{study.role}</p>
            <h1 className="font-heading mt-3 text-3xl font-semibold leading-tight text-[#111827] md:text-5xl">{study.title}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">{study.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">{study.stack.map((tech) => <TechBadge key={tech} label={tech} />)}</div>
          </header>
        </Reveal>
        {study.sections.map((section) => (
          <Reveal key={section.title}>
            <section className="rounded-[1.5rem] border border-[#D4A373]/10 bg-[#FAEDCD]/75 p-5 shadow-lg shadow-[#D4A373]/10 backdrop-blur-xl md:rounded-[2rem] md:p-8">
              <h2 className="font-heading text-xl font-semibold text-[#111827]">{section.title}</h2>
              <p className="mt-3 text-base leading-8 text-slate-600">{section.text}</p>
            </section>
          </Reveal>
        ))}
      </article>
    </SiteShell>
  );
}
