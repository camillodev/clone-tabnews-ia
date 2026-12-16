import { Bricolage_Grotesque } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  // the only weight in use (title and total)
  weight: "800",
});

export const metadata: Metadata = {
  title: "Em construção | clone-tabnews-ia",
  description: "Clone do TabNews em construção, feito com Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={bricolage.variable}>
      <body className="flex min-h-dvh flex-col bg-ground font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
