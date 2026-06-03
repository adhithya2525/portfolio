import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jai Adhithya K | AI & Data Science Engineer",
  description: "Portfolio of Jai Adhithya K - Aspiring AI & Data Science Engineer specializing in machine learning, full-stack development, and problem-solving. 300+ LeetCode problems solved.",
  keywords: ["AI Engineer", "Data Science", "Machine Learning", "Full Stack Developer", "Python", "Java", "React", "Portfolio"],
  authors: [{ name: "Jai Adhithya K" }],
  openGraph: {
    title: "Jai Adhithya K | AI & Data Science Engineer",
    description: "Portfolio showcasing AI/ML projects, competitive programming achievements, and software development skills.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-dark-bg text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
