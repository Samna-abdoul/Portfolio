import { projects, upcomingProjects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projets" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Projets
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Réalisations principales
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Voici quelques projets réalisés dans le cadre académique et personnel,
            orientés gestion, interfaces web et systèmes d’information.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/30 transition hover:-translate-y-2 hover:border-cyan-400/50"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300">
                  {project.type}
                </span>
                <span className="rounded-full bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-300">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-dashed border-cyan-400/30 bg-cyan-400/5 p-6">
          <h3 className="text-xl font-bold text-white">Projets à venir</h3>
          <p className="mt-2 text-slate-300">
            Ces projets seront ajoutés progressivement au portfolio après leur
            conception et leur développement.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {upcomingProjects.map((project) => (
              <span
                key={project}
                className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-200"
              >
                {project}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}