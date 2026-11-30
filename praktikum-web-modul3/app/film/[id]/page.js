// app/film/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarFilm } from '@/data/film';
import TombolFavorit from '@/components/TombolFavorit';

export function generateStaticParams() {
    return daftarFilm.map((film) => ({ id: film.id }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const film = daftarFilm.find((item) => item.id === id);
    if (!film) return { title: 'Film Tidak Ditemukan' };
    return {
        title: `${film.judul} (${film.tahun}) — CineKatalog`,
        description: film.sinopsis,
    };
}

export default async function DetailFilmPage({ params }) {
    const { id } = await params;
    const film = daftarFilm.find((item) => item.id === id);

    if (!film) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <Link
                href="/film"
                className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline"
            >
                ← Kembali ke Katalog Film
            </Link>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-start gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-5xl">
                        {film.ikon}
                    </div>
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
                                {film.genre}
                            </span>
                            <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${film.status === 'Tersedia'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                    }`}
                            >
                                {film.status}
                            </span>
                            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                                ⭐ {film.rating}/10
                            </span>
                        </div>
                        <h1 className="mt-2 text-2xl font-bold text-slate-900">
                            {film.judul}
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Sutradara: <strong className="text-slate-700">{film.sutradara}</strong> · {film.tahun} · {film.durasi}
                        </p>
                    </div>
                </div>

                <div className="mt-6 space-y-4">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Sinopsis</h2>
                        <p className="mt-2 leading-relaxed text-slate-700">{film.sinopsis}</p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                            <strong className="text-slate-800">🎭 Pemain:</strong>{' '}
                            {film.pemain}
                        </div>
                        <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                            <strong className="text-slate-800">🌐 Bahasa:</strong>{' '}
                            {film.bahasa}
                        </div>
                    </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-6">
                    <TombolFavorit judulFilm={film.judul} />
                </div>
            </article>
        </div>
    );
}
