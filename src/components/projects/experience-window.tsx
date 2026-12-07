import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { TechBadge } from "@/components/ui/tech-icon";

interface DomainSection {
  title: string;
  subtitle?: string;
  summary: string;
  stack?: string[];
  focus: string[];
  note?: string;
  website?: string;
  achievement?: string;
}

interface ExperienceItem {
  company: string;
  website: string;
  role: string;
  story: string;
  impact: string[];
  stack: string;
  domainSections?: DomainSection[];
}

const techlogixDomains: DomainSection[] = [
  {
    title: "Global Digital Banking Platform",
    summary: "Contributed to enterprise banking systems focused on secure customer experiences, reliability, and large-scale financial operations.",
    stack: ["C#", ".NET", "SQL Server"],
    focus: ["Banking", "Security", "Performance", "Reliability"],
  },
  {
    title: "Global Payroll & Workforce Management Platform",
    subtitle: "Payroll & Workforce Management Systems",
    summary: "Delivered enterprise frontend features for a global payroll and workforce management system used by distributed teams across multiple regions.",
    stack: ["React", "JavaScript", "TypeScript", ".NET"],
    focus: ["Payroll", "Workforce Management", "Employee Self Service", "Enterprise UX"],
    note: "Collaborated with globally distributed teams to deliver payroll functionality at enterprise scale.",
  },
  {
    title: "AI-Powered Government Procurement Platform",
    subtitle: "Government Procurement & AI",
    summary: "Built modern frontend experiences and AI-assisted workflows for a US procurement technology platform serving government contracting teams.",
    stack: ["Next.js", "React", "TypeScript", "OpenAI"],
    focus: ["AI Workflows", "Government Contracts", "Automation", "Data Intelligence"],
    note: "Worked with US-based teams to deliver AI-assisted procurement experiences focused on contract intelligence and automation.",
  },
  {
    title: "Middle East Financial Services Platform",
    subtitle: "Financial Services & Currency Exchange",
    summary: "Contributed to customer-facing digital experiences for a large regional financial services and currency exchange organization operating across the Middle East.",
    focus: ["Financial Services", "Currency Exchange", "Compliance", "Customer Experience"],
    note: "Built and enhanced operational workflows while working within the reliability expectations of financial services software.",
  },
  {
    title: "AI Hackathon Winner",
    summary: "Contributed to TERRA, the first-place team project at Techlogix’s 2024 AI Hackathon: a developer productivity prototype using LLMs, RAG, and workflow automation.",
    focus: ["LLM Workflows", "Automation", "Productivity", "Rapid Execution"],
    achievement: "🏆 First Place Winner",
  },
];

const startupDomains: DomainSection[] = [
  {
    title: "Upbeater",
    subtitle: "Founding Engineer · Part-time · Sep 2025–Present",
    summary: "Built Phase 1 of a Human-AI Workforce Platform from scratch at a Europe-based startup, including AI-powered onboarding and the initial PostgreSQL schema.",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "OpenAI Codex CLI", "Linear MCP"],
    focus: ["Product Architecture", "Frontend Development", "Backend Development", "AI Integrations", "Founder Collaboration"],
    note: "Work directly with founders on requirements, technical approaches, product ownership, and full-stack delivery. Designed a five-agent engineering workflow covering management, frontend, backend, QA, and DevOps, with Linear MCP and Git-based review and testing safeguards.",
    website: "https://upbeater.com/",
  },
  {
    title: "ExpertLinx · Canada",
    subtitle: "Freelance Software Engineer · Project-based engagements",
    summary: "Translate business requirements into functional prototypes for a Canadian company. Contribute to technical proposals and feasibility planning, including an insurance CRM and a field-service management platform.",
    focus: ["Rapid Prototyping", "Proofs of Concept", "Technical Feasibility", "Business Requirements"],
    note: "Use Lovable, Codex, and Claude to support prototyping and development. Client implementation details remain confidential.",
    website: "https://expertlinx.com/",
  },
];

const experience: ExperienceItem[] = [
  {
    company: "Techlogix",
    website: "https://www.techlogix.com/",
    role: "Principal Software Engineer · Sep 2025–Present",
    story: "Software Engineer (Aug 2021–Aug 2023) → Senior Software Engineer (Aug 2023–Sep 2025) → Principal Software Engineer (Sep 2025–Present). Enterprise engineering across banking, payroll, government procurement AI, financial services, and large-scale product systems while keeping client implementation details confidential.",
    impact: ["Own technical design and full-stack development with React, Next.js, TypeScript, NestJS, and OpenAI APIs", "Develop LLM-powered and agentic workflows for tool integration, automation, and document processing", "Delivered 50+ responsive frontend features; led migration of 100 legacy .NET services to REST APIs", "Developed automated tests, bringing frontend test coverage to approximately 85%"],
    stack: "React · Next.js · TypeScript · .NET · SQL Server · OpenAI · Azure DevOps",
    domainSections: techlogixDomains,
  },
  { company: "Technexia", website: "https://technexia.com/", role: "Executive Software Developer", story: "Built enterprise systems while growing backend, database, and cloud delivery depth.", impact: ["Designed 20+ web APIs", "Optimized SQL Server procedures and integration layers", "Implemented Azure DevOps database architecture for a US client"], stack: "ASP.NET MVC · SQL Server · JavaScript · Azure" },
  { company: "Pixcile Technologies", website: "http://www.pixcile.com/", role: "Software Engineer", story: "Built early production foundations across Microsoft technologies and JavaScript applications.", impact: ["Built practical frontend modules", "Created a Leaflet.js tracking module", "Strengthened full stack delivery fundamentals"], stack: "C# · ASP.NET · SQL · JavaScript · Leaflet.js" },
];

function DomainSectionCard({ section }: { section: DomainSection }) {
  return (
    <section className="mt-4 rounded-2xl border border-[#D4A373]/10 bg-[#FAEDCD]/25 p-4 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#D4A373]/20 hover:shadow-sm motion-reduce:transform-none">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#111827]">{section.title}</p>
          {section.subtitle ? <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#8A5A2B]">{section.subtitle}</p> : null}
        </div>
        {section.website ? <a href={section.website} target="_blank" rel="noreferrer" className="text-xs font-medium text-[#8A5A2B] transition hover:text-[#111827] hover:underline">Website ↗</a> : null}
      </div>
      <p className="mt-2 text-base leading-7 text-slate-600">{section.summary}</p>
      {section.stack ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {section.stack.map((tech) => <TechBadge key={tech} label={tech} />)}
        </div>
      ) : null}
      <StaggerGroup className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {section.focus.map((focus) => (
          <StaggerItem key={focus}>
            <p className="rounded-full bg-[#FEFAE0] px-3 py-2 text-xs font-medium text-[#8A5A2B] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm motion-reduce:transform-none">✓ {focus}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
      {section.note ? <p className="mt-3 text-base leading-7 text-slate-600">{section.note}</p> : null}
      {section.achievement ? <p className="mt-3 inline-flex rounded-full bg-[#FEFAE0] px-3 py-2 text-xs font-semibold text-[#8A5A2B]">{section.achievement}</p> : null}
    </section>
  );
}

function DomainSectionGrid({ sections }: { sections: DomainSection[] }) {
  return (
    <StaggerGroup>
      {sections.map((section) => (
        <StaggerItem key={section.title}>
          <DomainSectionCard section={section} />
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

export function ExperienceWindow() {
  return (
    <div className="space-y-4">
      <Reveal>
        <section className="rounded-2xl border border-[#D4A373]/10 bg-[#FAEDCD]/70 p-5 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#D4A373]/20 hover:shadow-md motion-reduce:transform-none">
        <p className="text-sm font-medium text-[#8A5A2B]">Startup Experience</p>
        <h2 className="font-heading mt-2 text-2xl font-semibold text-[#111827]">Early-stage product execution backed by enterprise discipline.</h2>
        <DomainSectionGrid sections={startupDomains} />
        </section>
      </Reveal>

      <StaggerGroup className="space-y-4">
        {experience.map((item) => (
        <StaggerItem key={item.company}>
          <article className="rounded-2xl border border-[#D4A373]/10 bg-[#FAEDCD]/70 p-5 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#D4A373]/20 hover:shadow-md motion-reduce:transform-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-lg font-semibold text-[#111827]">{item.company}</p>
            {item.website !== "#" ? <a href={item.website} target="_blank" rel="noreferrer" className="text-xs text-[#8A5A2B] transition hover:text-[#111827] hover:underline">{item.website}</a> : null}
          </div>
          <p className="text-sm font-medium text-[#8A5A2B]">{item.role}</p>
          <p className="mt-2 text-base leading-7 text-slate-600">{item.story}</p>
          <ul className="mt-3 space-y-1 text-sm leading-6 text-slate-600">{item.impact.map((bullet) => <li key={bullet}>• {bullet}</li>)}</ul>

          {item.domainSections ? <DomainSectionGrid sections={item.domainSections} /> : null}

          <div className="mt-3 flex flex-wrap gap-2">{item.stack.split(" · ").map((tech) => <TechBadge key={tech} label={tech} />)}</div>
          </article>
        </StaggerItem>
      ))}
      </StaggerGroup>
    </div>
  );
}
