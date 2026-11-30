// app/film/layout.js
export default function FilmLayout({ children }) {
    return (
        <section className="space-y-6">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-4">
                <p className="text-sm font-semibold text-indigo-900">
                    🎬 Koleksi Film — Tersedia lebih dari 500+ judul dari berbagai genre dan negara.
                </p>
                <p className="mt-1 text-xs text-indigo-700">
                    Banner ini berasal dari <strong>Nested Layout</strong> (app/film/layout.js), sehingga
                    tampil di halaman daftar film maupun halaman detail film.
                </p>
            </div>
            {children}
        </section>
    );
}
