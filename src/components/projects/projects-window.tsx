import Link from "next/link";
import { caseStudies } from "@/data/case-studies";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { TechBadge } from "@/components/ui/tech-icon";

interface ProjectSummary {
  name: string;
  website?: string;
  challenge: string;
  approach: string;
  outcome: string;
  stack: string[];
}

const projects: ProjectSummary[] = [
  { name: "AI-Powered Government Procurement Platform", challenge: "Government procurement teams needed smarter ways to identify contract opportunities and act on complex data.", approach: "Built modern frontend experiences and AI-assisted workflows for a procurement technology platform serving government contracting teams.", outcome: "Delivered practical AI product capabilities around contract intelligence, automation, and decision support.", stack: ["Next.js", "React", "TypeScript", "OpenAI"] },
  { name: "Global Payroll & Workforce Management Platform", challenge: "Global HR and payroll workflows required clarity, scale, and reliability across complex workforce operations.", approach: "Delivered enterprise frontend features for a payroll and workforce management system used by distributed teams across multiple regions.", outcome: "Supported more dependable payroll, workforce, and employee self-service workflows for enterprise teams.", stack: ["React", "TypeScript", ".NET", "SQL Server"] },
  { name: "Middle East Financial Services Platform", challenge: "Financial services workflows needed reliable customer-facing and operational experiences for currency exchange operations.", approach: "Contributed to customer-facing digital experiences for a large regional financial services and currency exchange organization operating across the Middle East.", outcome: "Enhanced operational and customer workflows while respecting compliance, reliability, and user experience expectations.", stack: ["React", "TypeScript", "REST APIs", "OAuth"] },
  { name: "ExpenseLinx", website: "https://expertlinx.com/", challenge: "Expense management required tenant-aware experiences, governance, and dependable release practices.", approach: "Connected product flows with backend integrations and deployment discipline across cloud environments.", outcome: "Delivered a maintainable foundation for scalable finance operations and future product growth.", stack: [".NET", "SQL Server", "Azure", "REST APIs"] },
];

export function ProjectsWindow() {
  return (
    <StaggerGroup className="grid gap-4 md:grid-cols-2">
      {caseStudies.map((study) => (
        <StaggerItem key={study.slug}>
          <article className="h-full rounded-2xl border border-[#D4A373]/10 bg-[#FAEDCD]/70 p-5 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none">
            <h2 className="font-heading text-xl font-semibold text-[#111827]"><Link href={`/projects/${study.slug}`} className="underline-offset-4 hover:underline">{study.title}</Link></h2>
            <p className="mt-2 text-sm text-[#8A5A2B]">{study.role}</p>
            <p className="mt-3 text-base leading-7 text-slate-600">{study.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">{study.stack.map((tech) => <TechBadge key={tech} label={tech} />)}</div>
            <Link href={`/projects/${study.slug}`} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#8A5A2B] underline-offset-4 hover:underline">Read case study →<span className="sr-only"> {study.title}</span></Link>
          </article>
        </StaggerItem>
      ))}
      {projects.map((project) => (
        <StaggerItem key={project.name}>
          <article id={project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")} className="scroll-mt-28 rounded-2xl border border-[#D4A373]/10 bg-[#FAEDCD]/70 p-5 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#D4A373]/20 hover:shadow-md motion-reduce:transform-none">
            <h2 className="text-lg font-semibold text-[#111827]"><a className="underline-offset-4 hover:underline" href={`#${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`}>{project.name}</a></h2>
            {project.website ? <a className="text-xs text-[#8A5A2B] transition hover:text-[#111827] hover:underline" href={project.website} target="_blank" rel="noreferrer">{project.website}</a> : null}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => <TechBadge key={tech} label={tech} />)}
            </div>
            <div className="mt-4 space-y-2 text-base leading-7 text-slate-600">
              <p><span className="font-medium text-[#111827]">Challenge:</span> {project.challenge}</p>
              <p><span className="font-medium text-[#111827]">Approach:</span> {project.approach}</p>
              <p><span className="font-medium text-[#111827]">Outcome:</span> {project.outcome}</p>
            </div>
          </article>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
