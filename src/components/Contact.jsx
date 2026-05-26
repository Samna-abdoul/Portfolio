import { profile } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 text-center shadow-2xl shadow-cyan-950/30 md:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Contact
        </p>

        <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
          Discutons d’un stage, d’un projet ou d’une collaboration.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
          Je suis disponible pour des opportunités liées au développement web,
          aux systèmes d’information et aux projets de gestion.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Envoyer un email
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
          >
            Voir GitHub
          </a>
        </div>

        <div className="mt-8 text-slate-300">
          <p>{profile.email}</p>
          <p>{profile.github}</p>
        </div>
      </div>
    </section>
  );
}