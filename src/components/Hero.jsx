import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden px-6 pb-24 pt-36 md:pb-32 md:pt-44"
    >
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute right-10 top-40 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
            Portfolio développeur web
          </p>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Bonjour, je suis{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-slate-200 md:text-2xl">
            {profile.role}
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {profile.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projets"
              className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              Voir mes projets
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-300"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur">
          <div className="rounded-2xl bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Profil</p>
            <h3 className="mt-2 text-2xl font-bold text-white">
              Développeur web junior
            </h3>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-slate-800/80 p-4">
                <p className="text-sm text-slate-400">Domaine</p>
                <p className="font-semibold text-slate-100">
                  Génie Logiciel & Systèmes d’Information
                </p>
              </div>
              <div className="rounded-2xl bg-slate-800/80 p-4">
                <p className="text-sm text-slate-400">Objectif</p>
                <p className="font-semibold text-slate-100">
                  Développer des solutions web utiles, propres et évolutives.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-800/80 p-4">
                <p className="text-sm text-slate-400">Localisation</p>
                <p className="font-semibold text-slate-100">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}