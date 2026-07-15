import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export function Contact() {
  return (
    <section
      id="contato"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Contato
              </span>

              <h2 className="mt-4 text-4xl font-bold md:text-5xl">
                Vamos transformar uma ideia em
                <span className="text-blue-500"> solução.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                Estou disponível para conversar sobre projetos, oportunidades,
                automações, inteligência artificial e desenvolvimento de
                software.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:contato@syntran.online"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.06]"
              >
                <FaEnvelope className="text-blue-400" size={24} />

                <div>
                  <p className="text-sm text-slate-500">E-mail</p>
                  <p className="font-semibold text-white">
                    contato@syntran.online
                  </p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/thiago-c-ribeiro-dev/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.06]"
              >
                <FaLinkedin className="text-blue-400" size={24} />

                <div>
                  <p className="text-sm text-slate-500">LinkedIn</p>
                  <p className="font-semibold text-white">Acessar perfil</p>
                </div>
              </a>

              <a
                href="https://github.com/thiagocamargo-dev"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.06]"
              >
                <FaGithub className="text-blue-400" size={24} />

                <div>
                  <p className="text-sm text-slate-500">GitHub</p>
                  <p className="font-semibold text-white">
                    thiagocamargo-dev
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/5541988658917"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.06]"
              >
                <FaWhatsapp className="text-blue-400" size={24} />

                <div>
                  <p className="text-sm text-slate-500">WhatsApp</p>
                  <p className="font-semibold text-white">Falar comigo</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}