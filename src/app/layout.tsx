import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anton Dwi Atmoko",
  description:
    "Portfolio of Anton Dwi Atmoko, an Informatics Engineering student at the State University of Surabaya and aspiring software developer focused on web development, mobile applications, and quality assurance.",
  keywords: [
    "Anton Dwi Atmoko",
    "Informatics Engineering",
    "State University of Surabaya",
    "Software Developer",
    "Web Developer",
    "Software QA",
    "Next.js",
    "React",
    "Flutter",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}