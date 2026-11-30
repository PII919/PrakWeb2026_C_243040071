// app/tentang/page.js
import Link from 'next/link';

export const metadata = {
    title: 'Tentang — CineKatalog',
};

export default function TentangPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Tentang CineKatalog</h1>
                <p className="mt-2 text-slate-600">
                    CineKatalog adalah platform katalog film digital yang menyajikan koleksi film terbaik
                    dari seluruh dunia. Kami membantu para pecinta film menemukan, menyimpan,
                    dan mengeksplorasi film favorit mereka dengan mudah.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">🎯 Misi Kami</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Menyediakan katalog film yang lengkap, informatif, dan mudah digunakan
                        bagi seluruh pecinta film di Indonesia.
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">📊 Statistik Platform</h2>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        <li>🎬 500+ Film tersedia</li>
                        <li>🎭 20+ Genre berbeda</li>
                        <li>⭐ Sistem rating film</li>
                        <li>❤️ Fitur simpan favorit</li>
                    </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">🌍 Genre Populer</h2>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        <li>Sci-Fi & Fantasy</li>
                        <li>Drama & Thriller</li>
                        <li>Action & Adventure</li>
                        <li>Animasi & Family</li>
                    </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">🛠️ Teknologi</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Dibangun dengan <strong>Next.js 16</strong> menggunakan App Router,
                        Server Components, Dynamic Routes, dan Tailwind CSS.
                    </p>
                    <p className="mt-1 text-xs text-indigo-600 font-medium">
                        Proyek Praktikum Pemrograman Web — Modul 3
                    </p>
                </div>
            </div>

            <Link
                href="/film"
                className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
                Jelajahi Katalog Film
            </Link>
        </div>
    );
}
