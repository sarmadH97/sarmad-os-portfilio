export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  sections: { title: string; text: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "upbeater",
    title: "Upbeater · Human-AI Workforce Platform",
    summary: "Building the first AI-powered MVP with the founders of a Europe-based startup.",
    role: "Founding Engineer · Part-time · Sep 2025–Present",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    sections: [
      { title: "The problem", text: "The founders needed to turn an early product direction for a Human-AI Workforce Platform into a functional first version." },
      { title: "My contribution", text: "I built Phase 1 from scratch, working directly with the founders to shape requirements, assess technical approaches, and take ownership of full-stack delivery." },
      { title: "Technical approach", text: "Used React and TypeScript for the frontend, FastAPI for backend development, and PostgreSQL for the initial data model. Product decisions were developed with the founders and iterated through implementation." },
      { title: "Solution developed", text: "A functional MVP with AI-powered user onboarding and an initial PostgreSQL database schema. I also configured a multi-agent engineering workflow to support ongoing development." },
      { title: "Demonstrated outcome", text: "Delivered the Phase 1 MVP. The founder’s existing recommendation highlights my ability to translate a vague brief into working features and contribute to product decisions." },
    ],
  },
  {
    slug: "multi-agent-engineering",
    title: "A five-agent engineering workflow",
    summary: "Configuring specialized AI agents around issues, implementation, review, and testing.",
    role: "Workflow design and configuration · Upbeater",
    stack: ["OpenAI Codex CLI", "Linear MCP", "Git", "AI Agent Orchestration"],
    sections: [
      { title: "The problem", text: "Early-stage product work requires coordination across requirements, frontend, backend, quality, and delivery. I wanted a structured way to use AI assistance across these responsibilities." },
      { title: "My contribution", text: "Designed and configured five specialized agents for engineering management, frontend, backend, QA, and DevOps." },
      { title: "Technical approach", text: "Used OpenAI Codex CLI with project-aware instructions and Linear MCP for issue retrieval. Established Git-based development workflows with code review and testing safeguards." },
      { title: "Solution developed", text: "A project-specific engineering workflow that gives agents defined areas of responsibility and connects their work to issue context and existing development practices." },
      { title: "Demonstrated outcome", text: "The workflow was configured for product engineering work. It connects defined engineering responsibilities with issue context, code review, and testing safeguards." },
    ],
  },
  {
    slug: "expertlinx-prototypes",
    title: "ExpertLinx · Business software prototypes",
    summary: "Turning requirements into tangible software concepts for a Canadian company.",
    role: "Freelance Software Engineer · Project-based engagements",
    stack: ["Lovable", "Codex", "Claude", "AI-assisted Development"],
    sections: [
      { title: "The problem", text: "Business stakeholders needed tangible ways to explore early solution ideas and assess technical feasibility before committing to further development." },
      { title: "My contribution", text: "Build prototypes from business requirements and contribute to technical proposals and feasibility planning." },
      { title: "Technical approach", text: "Use AI-assisted development tools including Lovable, Codex, and Claude to support prototyping and implementation, with the scope guided by the business requirements." },
      { title: "Solution developed", text: "Software prototypes and planning work for business applications. Engagements include proposals and feasibility planning for an insurance CRM and a field-service management platform.." },
      { title: "Demonstrated outcome", text: "Translated early ideas into tangible digital experiences and contributed to technical planning. Client-specific implementation details, feedback, and adoption figures are not disclosed." },
    ],
  },
  {
    slug: "terra",
    title: "TERRA · AI Developer Productivity Platform",
    summary: "A first-place team prototype at Techlogix’s 2024 AI Hackathon.",
    role: "Engineering contributor · Team project · 2024",
    stack: ["LLMs", "RAG", "Workflow Automation"],
    sections: [
      { title: "The problem", text: "Developer work spans task context, development workflows, and technical knowledge. The project explored bringing these together through an AI assistant." },
      { title: "My contribution", text: "Contributed to developing the AI-powered developer assistant as part of the hackathon team." },
      { title: "Technical approach", text: "Combined LLMs, retrieval-augmented generation (RAG), and workflow automation to support access to technical knowledge and development context." },
      { title: "Solution developed", text: "A prototype integrating task management, development workflows, and centralized access to technical knowledge." },
      { title: "Demonstrated outcome", text: "The team won first place at Techlogix’s 2024 AI Hackathon." },
    ],
  },
];
