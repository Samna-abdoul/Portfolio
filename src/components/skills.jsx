import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="competences" className="bg-slate-900/60 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Compétences
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Technologies et notions maîtrisées
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Une base solide en programmation, développement web et bases de
            données, avec une progression continue vers le full-stack.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <h3 className="text-xl font-bold text-white">{group.category}</h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}