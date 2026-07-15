const projects = [
  {
    title: "Syntran CRM",
    description:
      "CRM inteligente com IA, automação de atendimento e gestão de leads.",
    technologies: ["React", "Node.js", "PostgreSQL", "Docker"],
    status: "Em desenvolvimento",
  },
  {
    title: "Lead Finder",
    description:
      "Sistema para captação e organização de leads de empresas.",
    technologies: ["React", "TypeScript", "APIs", "PostgreSQL"],
    status: "Em desenvolvimento",
  },
];
export function Projects() {
  return (
    <section
      id="projetos"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Projetos
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Soluções que estou
            <span className="text-blue-500"> construindo.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Projetos voltados para inteligência artificial, automação e
            desenvolvimento de software.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
            >
              <span className="text-sm font-medium text-blue-400">
                {project.status}
              </span>

              <h3 className="mt-4 text-2xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="mt-7 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Ver detalhes →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}