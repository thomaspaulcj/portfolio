import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://www.thomaspaulcj.work"),
  title: "Thomas Paul CJ — Software Engineer & Creative Explorer",
  description: "Software engineer at PriceSenz, building web experiences and applied AI. Explore selected projects by Thomas Paul CJ, based in Kerala, India.",
  openGraph: {
    title: "Thomas Paul CJ — Curiosity, in code.",
    description: "Web engineering, applied AI, and a few interesting experiments.",
    url: "https://www.thomaspaulcj.work",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
