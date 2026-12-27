import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://marinodutra.vercel.app";
const title = `${profile.name} | Estudante de Engenharia de Computação e Desenvolvedor Full Stack`;
const description =
  "Portfólio de Marino Martins Dutra, estudante de Engenharia de Computação e desenvolvedor full stack (Java, Spring Boot, React e MySQL). Conheça a Gestão Nutricional, a Mardut e outros projetos.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Portfólio de Marino Martins Dutra",
  authors: [{ name: profile.name }],
  keywords: [
    "Marino Martins Dutra",
    "portfólio",
    "desenvolvedor full stack",
    "engenharia de computação",
    "Next.js",
    "React",
    "Spring Boot",
    "Java",
    "MySQL",
    "Gestão Nutricional",
    "Mardut",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title,
    description,
    siteName: `Portfólio de ${profile.name}`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `Portfólio de ${profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

const themeInitScript = `
(() => {
  try {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'dark' || stored === 'light' ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (_) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${inter.variable} ${sora.variable} ${mono.variable} scroll-smooth`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
