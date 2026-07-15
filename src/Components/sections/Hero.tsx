import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import foto from "../../assets/images/foto.png";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-6 pt-24"
    >
      <div className="absolute left-[-180px] top-[-180px] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[130px]" />

      <div className="absolute bottom-[-220px] right-[-180px] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-400">
            SOFTWARE ENGINEER
          </span>

          <h1 className="mt-7 text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
            Criando soluções
            <span className="block bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              inteligentes
            </span>
            com tecnologia.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            Desenvolvo aplicações modernas, automações e soluções com
            inteligência artificial para resolver problemas reais e transformar
            ideias em produtos digitais.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projetos"
              className="rounded-xl bg-blue-600 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
            >
              Ver projetos
            </a>

            <a
              href="https://github.com/thiagocamargo-dev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/10"
            >
              <FaGithub size={18} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/thiago-c-ribeiro-dev/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/10"
            >
              <FaLinkedin size={18} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-[500px] items-center justify-center"
        >
          <div className="absolute h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[90px]" />

          <div className="relative rounded-[40px] border border-blue-500/20 bg-white/[0.04] p-3 shadow-[0_30px_100px_rgba(37,99,235,0.25)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-900">
              <img
                src={foto}
                alt="Thiago Camargo, Software Engineer"
                className="h-[500px] w-[420px] object-cover object-top"
              />
            </div>
          </div>

          <div className="absolute -bottom-6 -left-5 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-400">
              Especialidade
            </p>

            <p className="mt-1 font-semibold text-white">
              IA, automação e software
            </p>
          </div>

          <div className="absolute -right-4 top-8 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
              Localização
            </p>

            <p className="mt-1 font-semibold text-white">
              Curitiba, PR
            </p>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-slate-600">
        Role para explorar ↓
      </div>
    </section>
  );
}