import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
        <div>
          <p className="font-semibold">
            Thiago<span className="text-blue-500">.dev</span>
          </p>

          <p className="mt-1 text-sm text-slate-500">
            © {currentYear} Thiago Camargo. Todos os direitos reservados.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/thiagocamargo-dev"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-white"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/thiago-c-ribeiro-dev/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-white"
          >
            <FaLinkedin size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
}