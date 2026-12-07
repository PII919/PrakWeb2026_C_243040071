import Link from 'next/link';

export default async function HalamanInspirasi() {
    // Mengambil data dari API publik gratis DummyJSON di Server Component
    const res = await fetch('https://dummyjson.com/recipes?limit=6', {
        cache: 'no-store',
    });

    if (!res.ok) {
        throw new Error('Gagal mengambil data dari API publik DummyJSON.');
    }

    const hasil = await res.json();
    const daftarResep = Array.isArray(hasil.recipes) ? hasil.recipes : [];

    return (
        <section className="space-y-8">
            {/* Header Section */}
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-rose-950/40 p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                            🍿 Teman Nonton · API Publik Gratis
                        </span>
                        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            Inspirasi Camilan Nonton
                        </h1>
                        <p className="max-w-2xl text-sm text-zinc-400">
                            Rekomendasi hidangan dan camilan untuk menemani maraton film di rumah.
                            Data diambil langsung di Server Component dari{' '}
                            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
                                dummyjson.com/recipes
                            </code>{' '}
                            dengan <code className="font-mono text-xs text-zinc-300">cache: &apos;no-store&apos;</code>.
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/80 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-rose-500/50 hover:bg-zinc-800"
                    >
                        &larr; Kembali ke Katalog Film
                    </Link>
                </div>
            </div>

            {/* Grid Kartu Camilan Nonton */}
            {daftarResep.length === 0 ? (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center text-sm text-zinc-400">
                    Belum ada inspirasi camilan nonton yang tersedia saat ini.
                </div>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {daftarResep.map((resep) => (
                        <article
                            key={resep.id}
                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/90 transition hover:-translate-y-0.5 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-950/20"
                        >
                            {/* Visual Header */}
                            <div className="relative flex h-24 items-end justify-between bg-gradient-to-br from-amber-500/20 via-rose-500/15 to-zinc-900 p-4">
                                <span className="rounded-full border border-zinc-700/80 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-200">
                                    {resep.cuisine}
                                </span>
                                <span className="rounded-full bg-zinc-950/85 px-2.5 py-0.5 text-xs font-bold text-amber-400">
                                    &#9733; {resep.rating}
                                </span>
                            </div>

                            {/* Body */}
                            <div className="flex flex-1 flex-col justify-between p-5">
                                <div>
                                    <h2 className="text-base font-bold text-white transition group-hover:text-amber-300">
                                        {resep.name}
                                    </h2>
                                    <p className="mt-2 text-xs text-zinc-400">
                                        Waktu siap:{' '}
                                        <span className="font-semibold text-zinc-200">
                                            {resep.prepTimeMinutes} menit
                                        </span>{' '}
                                        &middot; Level:{' '}
                                        <span className="font-semibold text-zinc-200">
                                            {resep.difficulty}
                                        </span>
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-3 text-xs text-zinc-500">
                                    <span>Cocok untuk Movie Night</span>
                                    <span className="font-medium text-amber-400/90">
                                        #{resep.id}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
