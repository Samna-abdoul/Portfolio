export default function Education() {
  return (
    <section id="formation" className="bg-slate-900/60 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Formation
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Parcours académique
            </h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-bold text-white">
              Génie Logiciel et Systèmes d’Information
            </h3>

            <p className="mt-3 text-lg text-cyan-300">
              Étudiant en troisième année
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              Formation orientée vers le développement logiciel, la conception
              des systèmes d’information, les bases de données, la programmation,
              la modélisation et la réalisation d’applications web.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Développement web",
                "Bases de données",
                "SQL / PL/SQL",
                "Programmation orientée objet",
                "Analyse et conception",
                "Systèmes d’information",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-slate-800/80 px-4 py-3 text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}