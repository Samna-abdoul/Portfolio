export default function About() {
  return (
    <section id="apropos" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              À propos
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Un profil orienté développement web et systèmes d’information.
            </h2>
          </div>

          <div className="space-y-5 text-lg leading-8 text-slate-300">
            <p>
              Je suis étudiant en troisième année de Génie Logiciel et Systèmes
              d’Information. Mon parcours me permet de combiner la logique du
              développement logiciel avec la compréhension des besoins métier.
            </p>

            <p>
              Je m’intéresse particulièrement à la création d’applications web,
              aux interfaces modernes, aux bases de données et aux systèmes de
              gestion. J’ai travaillé sur plusieurs projets académiques et
              personnels autour de la réservation, de la gestion administrative,
              de la recherche locale et des tableaux de bord.
            </p>

            <p>
              Mon objectif est de progresser vers un profil full-stack capable
              de concevoir, développer, déployer et maintenir des solutions
              professionnelles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}