import type { Metadata } from "next";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";

export const metadata: Metadata = {
  title: "MON FRANÇAIS — Master French Curriculum (A0 → B2)",
  description: "365-day, 730-hour French learning syllabus, progress tracker, study timer, and flashcards.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
