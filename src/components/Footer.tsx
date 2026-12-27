import { profile } from "@/data/profile";
import { contact } from "@/data/contact";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-tinta pb-24 pt-8 sm:pb-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 text-center text-sm text-slate-400 sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p>
          © {year} {profile.name}. Construído com Next.js, TypeScript e Tailwind CSS, com apoio de IA (Claude).
        </p>
        <div className="flex items-center gap-2">
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 transition hover:bg-slate-800 hover:text-white">GitHub</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 transition hover:bg-slate-800 hover:text-white">LinkedIn</a>
          <a href={`mailto:${contact.email}`} className="rounded-lg px-3 py-2 transition hover:bg-slate-800 hover:text-white">E-mail</a>
        </div>
      </div>
    </footer>
  );
}
