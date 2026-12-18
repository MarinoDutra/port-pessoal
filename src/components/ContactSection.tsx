"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { contact } from "@/data/contact";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/motion/SpotlightCard";

const icons: Record<string, React.ReactNode> = {
  WhatsApp: (
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15.02L2 22l5.1-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.17l-.3-.18-3.03.9.92-2.95-.2-.31a8.2 8.2 0 1 1 6.86 3.71Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.74 6.74 0 0 1-3.36-2.94c-.25-.44.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.8 4.8 0 0 0 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.56.68 2.17.74 2.95.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  ),
  Instagram: (
    <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.2 12 2.2Zm0 4.66a5.14 5.14 0 1 0 0 10.28 5.14 5.14 0 0 0 0-10.28Zm0 8.48a3.34 3.34 0 1 1 0-6.68 3.34 3.34 0 0 1 0 6.68Zm5.34-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
  ),
  "E-mail": (
    <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2.2.3 6.8 5.1 6.8-5.1a.9.9 0 0 0-.3-.05h-13a.9.9 0 0 0-.3.05Zm14 1.9-6.66 5a.9.9 0 0 1-1.08 0l-6.66-5v10.8c0 .5.4.9.9.9h12.6c.5 0 .9-.4.9-.9V7.7Z" />
  ),
  LinkedIn: (
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
  GitHub: (
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  ),
};

const items = [
  { label: "WhatsApp", value: contact.whatsappLabel, href: contact.whatsapp, color: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400" },
  { label: "Instagram", value: contact.instagramLabel, href: contact.instagram, color: "group-hover:text-pink-600 dark:group-hover:text-pink-400" },
  { label: "E-mail", value: contact.email, href: `mailto:${contact.email}`, color: "group-hover:text-indigo-600 dark:group-hover:text-indigo-400" },
  { label: "LinkedIn", value: "linkedin.com/in/marinodutra", href: contact.linkedin, color: "group-hover:text-sky-600 dark:group-hover:text-sky-400" },
  { label: "GitHub", value: "github.com/MarinoDutra", href: contact.github, color: "group-hover:text-slate-950 dark:group-hover:text-white" },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contato" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SpotlightCard className="rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900" innerClassName="isolate p-5 sm:p-12">
            {/* Brilho de fundo do bloco de contato */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 animate-aurora rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.18),transparent_65%)]" />

            <SectionHeading
              eyebrow="Contato"
              title="Vamos conversar?"
              description="Estou aberto a oportunidades de estágio, projetos e trocas de conhecimento. Fique à vontade para me chamar."
            />

            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">{icons.WhatsApp}</svg>
                Chamar no WhatsApp
              </motion.a>
              <motion.button
                type="button"
                onClick={copyEmail}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-w-[12rem] items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className={copied ? "text-emerald-600 dark:text-emerald-400" : undefined}
                  >
                    {copied ? "✓ E-mail copiado!" : "Copiar e-mail"}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>

            <motion.ul
              className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
            >
              {items.map((item) => {
                const external = !item.href.startsWith("mailto:");
                return (
                  <motion.li
                    key={item.label}
                    variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md active:scale-[0.98] dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-900/60 sm:p-5"
                    >
                      <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-slate-600 shadow-sm ring-1 ring-slate-200 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700 ${item.color}`}>
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                          {icons[item.label]}
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-900 dark:text-white">{item.label}</span>
                        <span className="mt-0.5 block truncate text-sm text-slate-600 transition-colors group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-400">
                          {item.value}
                        </span>
                      </span>
                      <span aria-hidden="true" className="ml-auto text-slate-400 transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
