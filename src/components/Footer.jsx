import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
      <p>
        © {new Date().getFullYear()} {profile.name}. Portfolio développé avec
        React, Vite et TailwindCSS.
      </p>
    </footer>
  );
}