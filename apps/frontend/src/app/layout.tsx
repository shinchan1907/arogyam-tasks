import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ADOS - Digital Operations OS",
  description: "Arogyam Digital Team Operating System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-background antialiased`}>
        <nav className="glass-panel mx-4 mt-4 px-6 py-4 flex justify-between items-center rounded-2xl mb-8 sticky top-4 z-50">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-gradient-to-tr from-primary to-accent rounded-lg flex items-center justify-center font-bold text-white shadow-lg">A</div>
            <span className="font-semibold text-lg tracking-tight text-white">ADOS <span className="text-white/50 text-sm font-normal ml-2 hidden sm:inline">Digital Ops</span></span>
          </div>
          <div className="flex gap-6 items-center">
            <a href="/board" className="text-sm font-medium hover:text-accent transition-colors">Kanban</a>
            <a href="/analytics" className="text-sm font-medium text-white/60 hover:text-accent transition-colors">Analytics</a>
            <a href="/ai" className="text-sm font-medium text-white/60 hover:text-accent transition-colors hidden md:block">AI Insights</a>
            <div className="h-8 w-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center ml-4 cursor-pointer hover:bg-white/20 transition-colors">
              <span className="text-xs">U</span>
            </div>
          </div>
        </nav>
        <main className="px-4 pb-12 animate-fade-in max-w-[1600px] mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
