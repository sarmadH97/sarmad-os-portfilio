export function AboutWindow() {
  return (
    <section aria-labelledby="about-heading" className="rounded-[1.5rem] border border-[#D4A373]/10 bg-[#FAEDCD]/75 p-5 shadow-lg shadow-[#D4A373]/10 backdrop-blur-xl md:rounded-[2rem] md:p-6">
      <p className="text-sm font-medium text-[#8A5A2B]">About me</p>
      <h2 id="about-heading" className="font-heading mt-2 text-2xl font-semibold text-[#111827]">Engineering with people and the problem in mind.</h2>
      <div className="mt-3 max-w-3xl space-y-3 text-base leading-7 text-slate-600">
        <p>I work across software engineering, product development, and technical consulting, from enterprise systems to early-stage products. I enjoy understanding how a business works and turning its requirements into software people can use.</p>
        <p>My interest in AI is practical: helping people make better use of their knowledge and time. I build with human review and clear responsibilities in mind, drawing on a master’s in Information Security and an interest in responsible AI adoption.</p>
        <p>Teaching IT has shaped how I explain technical decisions. I value clear communication with founders, colleagues, and learners, and I keep learning by building, experimenting, and sharing what I discover.</p>
      </div>
    </section>
  );
}
