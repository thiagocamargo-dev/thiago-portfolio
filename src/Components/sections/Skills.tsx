import {
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaHtml5,
  FaLaravel,
  FaNodeJs,
  FaPhp,
  FaPython,
  FaReact,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: FaHtml5 },
  { name: "CSS", icon: FaCss3Alt },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Prisma", icon: SiPrisma },
  { name: "PHP", icon: FaPhp },
  { name: "Laravel", icon: FaLaravel },
  { name: "Python", icon: FaPython },
  { name: "Docker", icon: FaDocker },
  { name: "MySQL", icon: SiMysql },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Git", icon: FaGitAlt },
];

export function Skills() {
  return (
    <section
      id="tecnologias"
      className="relative bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Tecnologias
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Ferramentas que utilizo para
            <span className="text-blue-500"> criar soluções.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Tecnologias que fazem parte dos meus estudos e projetos de
            desenvolvimento web, automação e inteligência artificial.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
          {skills.map(({ name, icon: Icon }) => (
            <article
              key={name}
              className="group flex min-h-32 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10"
            >
              <Icon
                size={38}
                className="text-slate-300 transition duration-300 group-hover:text-blue-400"
              />

              <span className="mt-4 text-center text-sm font-medium text-slate-300">
                {name}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}