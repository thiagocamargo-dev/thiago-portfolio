import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <a href="#inicio" className="text-xl font-bold text-white">
          Thiago<span className="text-blue-500">.Software Engineer</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#sobre"
            className="text-slate-300 transition hover:text-white"
          >
            Sobre
          </a>

          <a
            href="#tecnologias"
            className="text-slate-300 transition hover:text-white"
          >
            Tecnologias
          </a>

          <a
            href="#projetos"
            className="text-slate-300 transition hover:text-white"
          >
            Projetos
          </a>

          <a
            href="#contato"
            className="text-slate-300 transition hover:text-white"
          >
            Contato
          </a>
        </div>

        <div className="flex items-center gap-3">

          <a
            href="https://github.com/thiagocamargo-dev"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 p-2 text-slate-300 transition hover:border-blue-500 hover:text-white"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/thiago-c-ribeiro-dev/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 p-2 text-slate-300 transition hover:border-blue-500 hover:text-white"
          >
            <FaLinkedin size={20} />
          </a>

        </div>
      </nav>
    </header>
  );
}