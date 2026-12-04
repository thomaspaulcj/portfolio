import "./globals.css";

export const metadata = {
  title: "Thomas Paul CJ — Portfolio",
  description: "The personal portfolio of Thomas Paul CJ.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
