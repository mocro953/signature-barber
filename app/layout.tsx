import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://signature-barber.fr"),
  title: "SIGNATURE BARBER | Studio barber prive a Trelissac",
  description:
    "Studio barber prive a Trelissac. Coupe, barbe et transformation capillaire sur rendez-vous.",
  icons: {
    icon: "/logo-signature-icon.png",
    apple: "/logo-signature-icon.png",
  },
  openGraph: {
    title: "SIGNATURE BARBER",
    description:
      "Studio barber prive a Trelissac. Coupe, barbe et transformation capillaire sur rendez-vous.",
    images: ["/logo-signature-full.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
