"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

const navItems = [
  { href: "#inicio", label: "Início" },
  { href: "#projetos", label: "Projetos" },
  { href: "#mardut", label: "Mardut" },
  { href: "#skills", label: "Skills" },
  { href: "#formacao", label: "Formação" },
  { href: "#hobbies", label: "Hobbies" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Esconde o menu ao rolar para baixo e mostra ao rolar para cima.
  // No celular isso libera espaço na tela para o conteúdo.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 12);
    if (open) return;
    if (latest > previous && latest > 160) setHidden(true);
    else if (latest < previous - 4) setHidden(false);
  });

  // Destaca no menu a seção que está na tela
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5, 0.75] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Com o menu do celular aberto: trava a rolagem e fecha com Esc
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleNavigate = (href: string) => {
    setActive(href);
    setOpen(false);
  };

  // Com o menu do celular aberto a rolagem está travada, e o navegador ignora
  // o salto da âncora. Aqui a página destrava primeiro e só depois rola.
  const handleMobileNavigate = (event: React.MouseEvent, href: string) => {
    event.preventDefault();
    handleNavigate(href);
    window.history.pushState(null, "", href);
    window.setTimeout(() => document.getElementById(href.slice(1))?.scrollIntoView(), 50);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] backdrop-blur-md transition-colors duration-300 ${
          open
            ? "border-slate-200/70 bg-slate-50/95 dark:border-slate-800/70 dark:bg-slate-950/95"
            : scrolled
            ? "border-slate-200/70 bg-slate-50/85 dark:border-slate-800/70 dark:bg-slate-950/85"
            : "border-transparent bg-slate-50 dark:bg-slate-950"
        }`}
      >
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            onClick={() => handleNavigate("#inicio")}
            className="group flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            {/* Marca: M + prompt do terminal (▷) + cursor */}
            <Logo className="h-[34px] w-[34px]" />
            <span className="transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
              Marino Dutra
            </span>
          </a>

          <div className="hidden items-center gap-4 lg:flex">
            <ul className="flex items-center gap-1 text-sm font-medium">
              {navItems.map((item) => {
                const isActive = active === item.href;
                return (
                  <li key={item.href} className="relative">
                    {/* Fundo que desliza até o item ativo */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-indigo-50 dark:bg-indigo-950/60"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <a
                      href={item.href}
                      onClick={() => handleNavigate(item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative block rounded-lg px-3 py-2 transition-colors ${
                        isActive
                          ? "text-indigo-700 dark:text-indigo-300"
                          : "text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white/70 text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {/* Ícone que vira um X */}
              <span aria-hidden="true" className="relative block h-4 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current"
                  animate={open ? { top: "50%", rotate: 45, y: "-50%" } : { top: "0%", rotate: 0, y: "0%" }}
                  transition={{ duration: 0.25 }}
                />
                <motion.span
                  className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rounded-full bg-current"
                  animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current"
                  animate={open ? { bottom: "50%", rotate: -45, y: "50%" } : { bottom: "0%", rotate: 0, y: "0%" }}
                  transition={{ duration: 0.25 }}
                />
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-200 dark:border-slate-800 lg:hidden"
            >
              <motion.ul
                className="flex flex-col gap-1 px-4 py-3 text-base font-medium"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              >
                {navItems.map((item) => {
                  const isActive = active === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }}
                    >
                      <a
                        href={item.href}
                        onClick={(event) => handleMobileNavigate(event, item.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 transition active:scale-[0.98] ${
                          isActive
                            ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                            : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                        }`}
                      >
                        {item.label}
                        <span aria-hidden="true" className={isActive ? "opacity-100" : "opacity-30"}>
                          →
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Escurece o resto da tela com o menu aberto; tocar fora fecha */}
      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
