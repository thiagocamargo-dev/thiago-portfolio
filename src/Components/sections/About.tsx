const highlights = [
  {
    icon: "💻",
    title: "Desenvolvimento",
    description: "Aplicações web modernas, responsivas e escaláveis.",
  },
  {
    icon: "🤖",
    title: "Inteligência Artificial",
    description: "Agentes de IA, chatbots e soluções inteligentes.",
  },
  {
    icon: "⚙️",
    title: "Automação",
    description: "Automação de processos e integrações empresariais.",
  },
  {
    icon: "🎓",
    title: "Aprendizado contínuo",
    description: "Estudante de Engenharia de Software e novas tecnologias.",
  },
];

export function About() {
  return (
    <section
      id="sobre"
      className="relative bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Sobre mim
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Tecnologia para resolver
            <span className="text-blue-500"> problemas reais.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Sou Thiago Camargo, Software Engineer e estudante de Engenharia de
            Software. Desenvolvo aplicações web, automações e soluções com
            inteligência artificial, sempre buscando criar sistemas modernos,
            eficientes e fáceis de utilizar.
          </p>

          <p className="mt-4 text-lg leading-8 text-slate-400">
            Meu foco é transformar ideias em produtos digitais que simplificam
            processos, aumentam a produtividade e geram resultados para pessoas
            e empresas.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon, title, description }) => (
            <article
              key={title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.06]"
            >
              <div className="inline-flex rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-2xl">
                {icon}
              </div>

              <h3 className="mt-5 text-lg font-semibold">{title}</h3>

              <p className="mt-2 leading-7 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}