import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import packageJson from "../../package.json";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Taskify | Productivity Board",
  description: "A team productivity platform with Kanban boards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-slate-50">
      <body className={`${inter.className} h-full text-slate-900`}>
        <div className="flex flex-col min-h-screen">
          {/* Main Content */}
          <main className="flex-1">
            {children}
          </main>

          {/* Version Footer */}
          <footer className="p-4 text-center text-xs text-slate-400 border-t bg-white">
            Taskify Core v{packageJson.version} | Security-First Architecture
          </footer>
        </div>
      </body>
    </html>
  );
}
