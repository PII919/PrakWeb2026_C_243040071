'use client';

import { useEffect, useState } from 'react';

const GENRE_FILTER = ['Semua', 'Action', 'Drama', 'Sci-Fi', 'Komedi'];
const GENRE_PILIHAN = ['Action', 'Drama', 'Sci-Fi', 'Komedi'];

const GENRE_STYLE = {
    'Sci-Fi': {
        gradasi: 'from-cyan-500/25 via-indigo-600/25 to-zinc-900',
        badge: 'border-cyan-500/30 bg-cyan-500/15 text-cyan-300',
        ikon: '🚀',
    },
    Action: {
        gradasi: 'from-rose-600/30 via-orange-500/20 to-zinc-900',
        badge: 'border-rose-500/30 bg-rose-500/15 text-rose-300',
        ikon: '💥',
    },
    Drama: {
        gradasi: 'from-violet-600/25 via-fuchsia-600/20 to-zinc-900',
        badge: 'border-violet-500/30 bg-violet-500/15 text-violet-300',
        ikon: '🎭',
    },
    Komedi: {
        gradasi: 'from-amber-500/25 via-emerald-500/20 to-zinc-900',
        badge: 'border-amber-500/30 bg-amber-500/15 text-amber-300',
        ikon: '😄',
    },
    default: {
        gradasi: 'from-zinc-700/30 via-zinc-800/30 to-zinc-900',
        badge: 'border-zinc-600/40 bg-zinc-700/30 text-zinc-200',
        ikon: '🎞️',
    },
};

export default function KatalogFilmClient() {
    const [daftarFilm, setDaftarFilm] = useState([]);
    const [cari, setCari] = useState('');
    const [filterGenre, setFilterGenre] = useState('Semua');
    const [judul, setJudul] = useState('');
    const [genre, setGenre] = useState('Action');
    const [tahun, setTahun] = useState('');
    const [rating, setRating] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [pesanError, setPesanError] = useState('');
    const [pesanSukses, setPesanSukses] = useState('');

    async function muatFilm(kata = cari, gen = filterGenre) {
        setLoading(true);
        setPesanError('');

        try {
            const params = new URLSearchParams();
            if (kata.trim()) params.set('cari', kata.trim());
            if (gen !== 'Semua') params.set('genre', gen);

            const query = params.toString();
            const res = await fetch(query ? `/api/film?${query}` : '/api/film');
            if (!res.ok) throw new Error('Gagal memuat daftar film.');

            const json = await res.json();
            setDaftarFilm(json.data);
        } catch (err) {
            setPesanError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let dibatalkan = false;

        async function ambilDataAwal() {
            try {
                const res = await fetch('/api/film');
                if (!res.ok) throw new Error('Gagal memuat daftar film.');

                const json = await res.json();
                if (!dibatalkan) {
                    setDaftarFilm(json.data);
                }
            } catch (err) {
                if (!dibatalkan) {
                    setPesanError(err.message);
                }
            } finally {
                if (!dibatalkan) {
                    setLoading(false);
                }
            }
        }

        ambilDataAwal();

        return () => {
            dibatalkan = true;
        };
    }, []);

    async function handleTambah(e) {
        e.preventDefault();
        setPesanError('');
        setPesanSukses('');
        setSubmitting(true);

        try {
            const payload = {
                judul,
                genre,
                tahun: tahun.trim() === '' ? '' : Number(tahun),
            };
            if (rating.trim() !== '') {
                payload.rating = Number(rating);
            }

            const res = await fetch('/api/film', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const json = await res.json();
            if (!res.ok) {
                setPesanError(json.pesan || 'Gagal menambahkan film.');
                return;
            }

            setJudul('');
            setTahun('');
            setRating('');
            setPesanSukses(`Film "${json.data.judul}" berhasil ditambahkan ke katalog.`);
            await muatFilm(cari, filterGenre);
        } catch {
            setPesanError('Terjadi kesalahan jaringan saat menambah film.');
        } finally {
            setSubmitting(false);
        }
    }

    async function handleToggleStatus(film) {
        setPesanError('');
        setPesanSukses('');

        try {
            const res = await fetch(`/api/film/${film.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tersedia: !film.tersedia }),
            });

            const json = await res.json();
            if (!res.ok) {
                setPesanError(json.pesan || 'Gagal memperbarui status film.');
                return;
            }

            setPesanSukses(
                `Status "${film.judul}" diperbarui menjadi ${json.data.tersedia ? 'Sedang Tayang' : 'Arsip'}.`
            );
            await muatFilm(cari, filterGenre);
        } catch {
            setPesanError('Terjadi kesalahan jaringan saat memperbarui status.');
        }
    }

    async function handleHapus(film) {
        setPesanError('');
        setPesanSukses('');

        try {
            const res = await fetch(`/api/film/${film.id}`, {
                method: 'DELETE',
            });

            const json = await res.json();
            if (!res.ok) {
                setPesanError(json.pesan || 'Gagal menghapus film.');
                return;
            }

            setPesanSukses(`Film "${film.judul}" berhasil dihapus dari katalog.`);
            await muatFilm(cari, filterGenre);
        } catch {
            setPesanError('Terjadi kesalahan jaringan saat menghapus film.');
        }
    }

    function handleCariSubmit(e) {
        e.preventDefault();
        muatFilm(cari, filterGenre);
    }

    function handleResetFilter() {
        setCari('');
        setFilterGenre('Semua');
        muatFilm('', 'Semua');
    }

    const totalTersedia = daftarFilm.filter((film) => film.tersedia).length;
    const totalArsip = daftarFilm.length - totalTersedia;

    return (
        <div className="space-y-8">
            {/* Hero Header & Ringkasan KPI */}
            <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-rose-950/50 p-6 sm:p-8 shadow-xl shadow-black/40">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="space-y-2.5">
                        <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-rose-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                            Koleksi Sinema Pilihan
                        </span>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            Katalog Film SinemaKampus
                        </h1>
                        <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
                            Jelajahi daftar film terbaik berdasarkan genre, pantau status penayangan,
                            dan kelola koleksi secara langsung melalui API{' '}
                            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-rose-300">
                                /api/film
                            </code>
                            .
                        </p>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-3 gap-3 sm:w-auto">
                        <div className="rounded-xl border border-zinc-800 bg-zinc-950/75 px-4 py-3 text-center backdrop-blur">
                            <div className="text-2xl font-bold text-white">
                                {daftarFilm.length}
                            </div>
                            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                                Total Film
                            </div>
                        </div>

                        <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/30 px-4 py-3 text-center backdrop-blur">
                            <div className="text-2xl font-bold text-emerald-400">
                                {totalTersedia}
                            </div>
                            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300/80">
                                Tersedia
                            </div>
                        </div>

                        <div className="rounded-xl border border-amber-500/25 bg-amber-950/30 px-4 py-3 text-center backdrop-blur">
                            <div className="text-2xl font-bold text-amber-400">
                                {totalArsip}
                            </div>
                            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300/80">
                                Arsip
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Studio Form: Tambah Film Baru */}
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/75 p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 className="text-base font-bold text-white">
                            Tambah Koleksi Film Baru
                        </h2>
                        <p className="text-xs text-zinc-400">
                            Kirim data film baru ke server melalui <code className="font-mono text-zinc-300">POST /api/film</code>.
                        </p>
                    </div>
                    <span className="rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                        Rating default: 8.0
                    </span>
                </div>

                <form onSubmit={handleTambah} noValidate className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        <div className="lg:col-span-2">
                            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                                Judul Film
                            </label>
                            <input
                                type="text"
                                placeholder="Contoh: Dune: Part Two"
                                value={judul}
                                onChange={(e) => setJudul(e.target.value)}
                                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-rose-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                                Genre
                            </label>
                            <select
                                value={genre}
                                onChange={(e) => setGenre(e.target.value)}
                                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none"
                            >
                                {GENRE_PILIHAN.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                                Tahun Rilis
                            </label>
                            <input
                                type="number"
                                placeholder="1900–2030"
                                value={tahun}
                                onChange={(e) => setTahun(e.target.value)}
                                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-rose-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                                Rating (0–10)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                placeholder="Opsional (8.0)"
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-rose-500 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="cursor-pointer rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-950 transition hover:bg-rose-500 disabled:opacity-60"
                        >
                            {submitting ? 'Menyimpan...' : '+ Tambah ke Katalog'}
                        </button>
                    </div>
                </form>
            </section>

            {/* Alerts */}
            {pesanError && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-950/50 px-4 py-3 text-sm font-medium text-rose-200">
                    &#9888;&#65039; {pesanError}
                </div>
            )}

            {pesanSukses && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm font-medium text-emerald-200">
                    &#10003; {pesanSukses}
                </div>
            )}

            {/* Toolbar Pencarian & Filter Genre ala Streaming */}
            <section className="flex flex-col gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-2">
                    {GENRE_FILTER.map((gen) => (
                        <button
                            key={gen}
                            type="button"
                            onClick={() => {
                                setFilterGenre(gen);
                                muatFilm(cari, gen);
                            }}
                            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${filterGenre === gen
                                    ? 'bg-rose-600 text-white shadow-sm shadow-rose-950'
                                    : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-white'
                                }`}
                        >
                            {gen}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleCariSubmit} className="flex flex-1 gap-2 lg:max-w-md">
                    <input
                        type="text"
                        placeholder="Cari judul film (mis. Dark, Parasite)..."
                        value={cari}
                        onChange={(e) => setCari(e.target.value)}
                        className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
                    />
                    <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-white"
                    >
                        Cari
                    </button>
                    {(cari || filterGenre !== 'Semua') && (
                        <button
                            type="button"
                            onClick={handleResetFilter}
                            className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                        >
                            Reset
                        </button>
                    )}
                </form>
            </section>

            {/* Grid Kartu Poster Film */}
            {loading ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-64 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/70"
                        />
                    ))}
                </div>
            ) : daftarFilm.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 p-12 text-center">
                    <div className="text-3xl">🎞️</div>
                    <p className="mt-2 text-sm font-medium text-zinc-300">
                        Tidak ada film yang sesuai dengan pencarian atau filter genre.
                    </p>
                    <button
                        type="button"
                        onClick={handleResetFilter}
                        className="mt-4 cursor-pointer rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700"
                    >
                        Tampilkan Semua Film
                    </button>
                </div>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {daftarFilm.map((film) => {
                        const gaya = GENRE_STYLE[film.genre] || GENRE_STYLE.default;

                        return (
                            <article
                                key={film.id}
                                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/90 transition hover:-translate-y-0.5 hover:border-zinc-600 hover:shadow-xl hover:shadow-black/50"
                            >
                                {/* Visual Poster Card Header */}
                                <div className={`relative flex h-32 flex-col justify-between bg-gradient-to-br ${gaya.gradasi} p-4`}>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-950/80 px-2.5 py-1 text-xs font-bold text-amber-400 backdrop-blur">
                                            &#9733; {Number(film.rating).toFixed(1)}
                                        </span>

                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur ${film.tersedia
                                                    ? 'border border-emerald-500/30 bg-emerald-950/75 text-emerald-300'
                                                    : 'border border-amber-500/30 bg-amber-950/75 text-amber-300'
                                                }`}
                                        >
                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${film.tersedia ? 'bg-emerald-400' : 'bg-amber-400'
                                                    }`}
                                            />
                                            {film.tersedia ? 'Tersedia / Tayang' : 'Tidak Tersedia'}
                                        </span>
                                    </div>

                                    <div className="flex items-end justify-between">
                                        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${gaya.badge}`}>
                                            {film.genre}
                                        </span>
                                        <span className="text-3xl opacity-90 drop-shadow">
                                            {gaya.ikon}
                                        </span>
                                    </div>
                                </div>

                                {/* Detail Info */}
                                <div className="flex flex-1 flex-col justify-between p-5">
                                    <div>
                                        <div className="flex items-center justify-between text-xs text-zinc-500">
                                            <span>Rilis {film.tahun}</span>
                                            <span className="font-mono">ID #{film.id}</span>
                                        </div>
                                        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-white transition group-hover:text-rose-300">
                                            {film.judul}
                                        </h3>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800 pt-4">
                                        <button
                                            type="button"
                                            onClick={() => handleToggleStatus(film)}
                                            className="flex-1 cursor-pointer rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
                                        >
                                            {film.tersedia
                                                ? 'Arsipkan (PATCH)'
                                                : 'Tayangkan (PATCH)'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleHapus(film)}
                                            className="cursor-pointer rounded-xl border border-rose-500/30 bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-900/60 hover:text-white"
                                        >
                                            Hapus (DELETE)
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
