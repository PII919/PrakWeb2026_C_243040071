import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'SinemaKampus — Katalog Film',
  description: 'Katalog Film Next.js 16 (Data Fetching & Route Handlers API)',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100 antialiased selection:bg-rose-500/30 selection:text-rose-200">
        <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-amber-500 text-lg shadow-sm shadow-rose-950">
                🎬
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-bold tracking-tight text-white transition group-hover:text-rose-400">
                  SinemaKampus
                </span>
                <span className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
                  Katalog Film
                </span>
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm font-medium">
              <Link
                href="/"
                className="rounded-lg px-3.5 py-2 text-zinc-200 transition hover:bg-zinc-900 hover:text-white"
              >
                Katalog Film
              </Link>
              <Link
                href="/inspirasi"
                className="rounded-lg px-3.5 py-2 text-zinc-300 transition hover:bg-zinc-900 hover:text-amber-300"
              >
                🍿 Inspirasi Camilan Nonton
              </Link>
              <Link
                href="/api/film"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-300 transition hover:border-rose-500/60 hover:text-rose-300"
              >
                JSON API /api/film
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {children}
        </main>

        <footer className="border-t border-zinc-800/80 bg-zinc-950 py-5 text-center text-xs text-zinc-500">
          SinemaKampus &mdash; Katalog Film &copy; 2026 &middot; Modul 4 Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}
