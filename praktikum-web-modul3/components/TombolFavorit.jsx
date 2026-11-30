// components/TombolFavorit.jsx
'use client';

import { useState } from 'react';

export default function TombolFavorit({ judulFilm }) {
    const [favorit, setFavorit] = useState(false);
    const [jumlahSuka, setJumlahSuka] = useState(42);

    function handleKlik() {
        if (favorit) {
            setFavorit(false);
            setJumlahSuka((prev) => prev - 1);
        } else {
            setFavorit(true);
            setJumlahSuka((prev) => prev + 1);
        }
    }

    return (
        <div className="flex flex-wrap items-center gap-4">
            <button
                type="button"
                onClick={handleKlik}
                className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${favorit
                    ? 'bg-rose-500 text-white hover:bg-rose-600'
                    : 'border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white'
                    }`}
            >
                {favorit ? '❤️ Tersimpan di Favorit' : '🤍 Tambah ke Favorit'}
            </button>
            <span className="text-sm text-slate-600">
                {jumlahSuka} orang menyukai <strong>{judulFilm}</strong>
            </span>
        </div>
    );
}
