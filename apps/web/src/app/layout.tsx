import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aureon AI — One Intelligence. Infinite Possibilities.",
  description: "Next-generation all-in-one AI ecosystem combining conversational AI, coding, documents, vision, voice, and agents.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-obsidian-900 text-gray-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
