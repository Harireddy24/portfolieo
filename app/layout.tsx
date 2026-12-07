import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hari-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.displayName} | Full-Stack & Data Science Portfolio`,
    template: `%s | ${PROFILE.displayName}`,
  },
  description:
    "Personal portfolio of Hari Narayana Reddy Machupalli — B.Tech Mechanical Engineering student & aspiring Full-Stack Developer, Python Developer, and Data Science enthusiast.",
  keywords: [
    "Hari Narayana Reddy",
    "Hari Narayana Reddy Machupalli",
    "Python Developer",
    "Data Science Enthusiast",
    "Full-Stack Developer Portfolio",
    "Next.js Portfolio",
    "Pandas",
    "SQL",
    "MySQL",
  ],
  authors: [{ name: PROFILE.fullName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${PROFILE.displayName} Portfolio`,
    title: `${PROFILE.displayName} | Aspiring Full-Stack Developer & Data Science Enthusiast`,
    description: PROFILE.careerObjective,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.displayName} | Developer & Data Portfolio`,
    description: PROFILE.heroTagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080B14" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
