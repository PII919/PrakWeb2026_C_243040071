// app/page.js
import Link from 'next/link';
import { daftarFilm } from '@/data/film';

export default function HomePage() {
  const filmPilihan = daftarFilm.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="rounded-2xl bg-gradient-to-br from-indigo-700 to-indigo-900 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-indigo-100">
          🎬 Katalog Film Terlengkap
        </span>
        <h1 className="mt-4 text-3xl font-bold leading-tight">
          Selamat Datang di CineKatalog
        </h1>
        <p className="mt-3 max-w-xl text-indigo-200">
          Temukan film-film terbaik dari berbagai genre — aksi, drama, sci-fi, animasi, dan masih banyak lagi.
          Simpan favoritmu dan nikmati pengalaman menonton yang lebih terorganisir.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/film"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Lihat Katalog Film
          </Link>
          <Link
            href="/tentang"
            className="rounded-lg border border-indigo-400 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
          >
            Tentang Kami
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { angka: '500+', label: 'Film Tersedia', ikon: '🎬' },
          { angka: '20+', label: 'Genre Film', ikon: '🎭' },
          { angka: '50+', label: 'Negara Produksi', ikon: '🌍' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 text-center"
          >
            <div className="text-3xl">{stat.ikon}</div>
            <p className="mt-2 text-2xl font-bold text-indigo-700">{stat.angka}</p>
            <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Film Rekomendasi */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Film Pilihan Editor</h2>
          <Link
            href="/film"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Semua Film &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {filmPilihan.map((film) => (
            <Link
              key={film.id}
              href={`/film/${film.id}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-3xl">
                {film.ikon}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900 group-hover:text-indigo-700 transition">
                {film.judul}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{film.sutradara} · {film.tahun}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                  {film.genre}
                </span>
                <span className="text-xs font-semibold text-yellow-600">⭐ {film.rating}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
