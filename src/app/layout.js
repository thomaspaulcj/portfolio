import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.thomaspaulcj.work"),
  title: "Thomas Paul CJ — Full Stack Developer",
  description: "Full stack developer and Software Engineer I at PriceSenz in Kochi, India. I build web products end to end with React, Next.js, Node.js and PostgreSQL, and bring in AI where it helps.",
  openGraph: {
    title: "Thomas Paul CJ — Full Stack Developer",
    description: "Web products built end to end, with applied AI where it helps.",
    url: "https://www.thomaspaulcj.work",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning className={`${display.variable} ${serif.variable} ${mono.variable}`}><head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}catch(e){}` }} /></head><body>{children}</body></html>;
}
