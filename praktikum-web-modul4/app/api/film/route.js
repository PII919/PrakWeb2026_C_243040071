import { NextResponse } from 'next/server';
import {
    buatIdFilmBaru,
    getSemuaFilm,
    validasiPayloadTambahFilm,
} from '@/lib/filmStore';

// GET /api/film, /api/film?cari=dark, atau /api/film?genre=Action
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
    const genre = (searchParams.get('genre') || '').trim();

    let hasil = getSemuaFilm();

    if (kataKunci) {
        hasil = hasil.filter((film) =>
            film.judul.toLowerCase().includes(kataKunci)
        );
    }

    if (genre && genre !== 'Semua') {
        hasil = hasil.filter(
            (film) => film.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    return NextResponse.json(
        { total: hasil.length, data: hasil },
        { status: 200 }
    );
}

// POST /api/film untuk menambah film baru
export async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { pesan: 'Format JSON tidak valid.' },
            { status: 400 }
        );
    }

    const hasilValidasi = validasiPayloadTambahFilm(body);
    if (hasilValidasi.error) {
        return NextResponse.json(
            { pesan: hasilValidasi.error },
            { status: 400 }
        );
    }

    const daftarFilm = getSemuaFilm();
    const filmBaru = {
        id: buatIdFilmBaru(),
        ...hasilValidasi.data,
    };

    daftarFilm.push(filmBaru);

    return NextResponse.json(
        { pesan: 'Film berhasil ditambahkan.', data: filmBaru },
        { status: 201 }
    );
}
