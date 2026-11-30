// app/film/page.js
import Link from 'next/link';
import { daftarFilm } from '@/data/film';

export const metadata = {
    title: 'Katalog Film — CineKatalog',
    description: 'Daftar lengkap film terbaik dari berbagai genre.',
};

export default function KatalogFilmPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Katalog Film</h1>
            <p className="mt-1 text-sm text-slate-600">
                Temukan film favoritmu. Klik judul film untuk melihat detail lengkapnya.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {daftarFilm.map((film) => (
                    <div
                        key={film.id}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
                    >
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                                    {film.ikon}
                                </span>
                                <span
                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${film.status === 'Tersedia'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-amber-100 text-amber-800'
                                        }`}
                                >
                                    {film.status}
                                </span>
                            </div>

                            <h2 className="mt-4 text-lg font-semibold text-slate-900">
                                {film.judul}
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                {film.sutradara} · {film.tahun}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                                {film.sinopsis}
                            </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-xs font-medium text-slate-500">
                                    {film.genre}
                                </span>
                                <span className="text-xs text-yellow-600 font-semibold">
                                    ⭐ {film.rating}/10
                                </span>
                            </div>
                            <Link
                                href={`/film/${film.id}`}
                                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
                            >
                                Lihat Detail
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
