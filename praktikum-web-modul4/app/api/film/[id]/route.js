import { NextResponse } from 'next/server';
import {
    getSemuaFilm,
    setSemuaFilm,
    validasiPayloadUpdateFilm,
} from '@/lib/filmStore';

function cariFilmById(idParam) {
    const idAngka = Number(idParam);
    if (!Number.isInteger(idAngka) || idAngka <= 0) {
        return null;
    }
    return getSemuaFilm().find((film) => film.id === idAngka) || null;
}

// GET /api/film/:id
export async function GET(request, { params }) {
    const { id } = await params; // Wajib await params di Next.js 16
    const film = cariFilmById(id);

    if (!film) {
        return NextResponse.json(
            { pesan: `Film dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/film/:id
export async function PATCH(request, { params }) {
    const { id } = await params;
    const film = cariFilmById(id);

    if (!film) {
        return NextResponse.json(
            { pesan: `Film dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { pesan: 'Format JSON tidak valid.' },
            { status: 400 }
        );
    }

    const hasilValidasi = validasiPayloadUpdateFilm(body);
    if (hasilValidasi.error) {
        return NextResponse.json(
            { pesan: hasilValidasi.error },
            { status: 400 }
        );
    }

    Object.assign(film, hasilValidasi.data);

    return NextResponse.json(
        { pesan: 'Data film berhasil diperbarui.', data: film },
        { status: 200 }
    );
}

// DELETE /api/film/:id
export async function DELETE(request, { params }) {
    const { id } = await params;
    const film = cariFilmById(id);

    if (!film) {
        return NextResponse.json(
            { pesan: `Film dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    const daftarFilm = getSemuaFilm();
    setSemuaFilm(daftarFilm.filter((item) => item.id !== film.id));

    return NextResponse.json(
        { pesan: `Film dengan ID ${id} berhasil dihapus.` },
        { status: 200 }
    );
}
