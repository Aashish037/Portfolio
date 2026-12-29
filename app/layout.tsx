import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import { getContent } from "@/lib/content";

// Order matters: the ui files hold per-element styles and have to come last.
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/controls.css";
import "./styles/motion.css";
import "./styles/responsive.css";
import "./styles/ui.css";
import "./styles/ui-sections.css";
import "./styles/thumbs.css";
import "./styles/scrollbar.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-host",
});

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getContent()).settings.site;
  return {
    metadataBase: new URL("https://asishsingh.vercel.app"),
    title,
    description,
    openGraph: { type: "website", url: "/", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Runs before first paint: saved theme, else the system setting; preloader once per browser session.
const bootScript = `try {
  var t = localStorage.getItem('theme');
  document.documentElement.dataset.theme = t || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (sessionStorage.getItem('seen')) document.documentElement.classList.add('seen');
  sessionStorage.setItem('seen', '1');
} catch (e) {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      {/* Browser extensions such as Grammarly add attributes to <body> before React starts. */}
      <body className={hostGrotesk.variable} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
