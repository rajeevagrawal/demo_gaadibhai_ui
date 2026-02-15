import "./globals.css";

export const metadata = {
  title: "GaadiBhai Demo",
  description: "Simple vehicle marketplace built with Next.js and React"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
