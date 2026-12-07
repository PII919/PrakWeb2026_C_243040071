const TAHUN_MIN = 1900;
const TAHUN_MAX = 2030;
const RATING_MIN = 0;
const RATING_MAX = 10;
const RATING_DEFAULT = 8.0;

const dataAwal = [
    {
        id: 1,
        judul: 'Interstellar',
        genre: 'Sci-Fi',
        tahun: 2014,
        rating: 8.7,
        tersedia: true,
    },
    {
        id: 2,
        judul: 'The Dark Knight',
        genre: 'Action',
        tahun: 2008,
        rating: 9.0,
        tersedia: true,
    },
    {
        id: 3,
        judul: 'Parasite',
        genre: 'Drama',
        tahun: 2019,
        rating: 8.5,
        tersedia: true,
    },
    {
        id: 4,
        judul: 'Agak Laen',
        genre: 'Komedi',
        tahun: 2024,
        rating: 8.1,
        tersedia: false,
    },
];

if (!globalThis.daftarFilmStore) {
    globalThis.daftarFilmStore = dataAwal.map((film) => ({ ...film }));
}

if (!globalThis.filmNextIdStore) {
    const maxId = globalThis.daftarFilmStore.reduce(
        (max, film) => (film.id > max ? film.id : max),
        0
    );
    globalThis.filmNextIdStore = maxId + 1;
}

/** Mengambil seluruh daftar film dari penyimpanan memori server. */
export function getSemuaFilm() {
    return globalThis.daftarFilmStore;
}

/** Mengganti daftar film pada penyimpanan memori server. */
export function setSemuaFilm(daftarBaru) {
    globalThis.daftarFilmStore = daftarBaru;
}

/** Menghasilkan ID auto-increment baru yang unik selama sesi server berjalan. */
export function buatIdFilmBaru() {
    const idBaru = globalThis.filmNextIdStore;
    globalThis.filmNextIdStore += 1;
    return idBaru;
}

function parseTahunValid(nilai) {
    if (
        nilai === undefined ||
        nilai === null ||
        nilai === '' ||
        typeof nilai === 'boolean'
    ) {
        return null;
    }

    const angka = Number(nilai);
    if (!Number.isInteger(angka) || angka < TAHUN_MIN || angka > TAHUN_MAX) {
        return null;
    }

    return angka;
}

function parseRatingValid(nilai) {
    if (
        nilai === undefined ||
        nilai === null ||
        nilai === '' ||
        typeof nilai === 'boolean'
    ) {
        return null;
    }

    const angka = Number(nilai);
    if (!Number.isFinite(angka) || angka < RATING_MIN || angka > RATING_MAX) {
        return null;
    }

    return Math.round(angka * 10) / 10;
}

/** Memvalidasi payload JSON untuk penambahan film baru (POST /api/film). */
export function validasiPayloadTambahFilm(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { error: 'Format payload JSON harus berupa objek.' };
    }

    const judul = typeof body.judul === 'string' ? body.judul.trim() : '';
    if (!judul) {
        return { error: 'Judul film wajib diisi dan tidak boleh kosong.' };
    }

    if (
        body.genre !== undefined &&
        body.genre !== null &&
        typeof body.genre !== 'string'
    ) {
        return { error: 'Genre film harus berupa teks.' };
    }
    const genre =
        (typeof body.genre === 'string' ? body.genre.trim() : '') || 'Drama';

    const tahun = parseTahunValid(body.tahun);
    if (tahun === null) {
        return {
            error: `Tahun rilis wajib berupa bilangan bulat valid (${TAHUN_MIN}–${TAHUN_MAX}).`,
        };
    }

    let rating = RATING_DEFAULT;
    if (
        body.rating !== undefined &&
        body.rating !== null &&
        body.rating !== ''
    ) {
        const ratingParsed = parseRatingValid(body.rating);
        if (ratingParsed === null) {
            return {
                error: `Rating film harus berupa angka antara ${RATING_MIN} sampai ${RATING_MAX}.`,
            };
        }
        rating = ratingParsed;
    }

    let tersedia = true;
    if (body.tersedia !== undefined) {
        if (typeof body.tersedia !== 'boolean') {
            return { error: 'Field tersedia harus berupa boolean (true/false).' };
        }
        tersedia = body.tersedia;
    }

    return { data: { judul, genre, tahun, rating, tersedia } };
}

/** Memvalidasi payload JSON untuk pembaruan parsial film (PATCH /api/film/[id]). */
export function validasiPayloadUpdateFilm(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { error: 'Format payload JSON harus berupa objek.' };
    }

    const perubahan = {};

    if (body.judul !== undefined) {
        const judul = typeof body.judul === 'string' ? body.judul.trim() : '';
        if (!judul) {
            return { error: 'Judul film tidak boleh kosong.' };
        }
        perubahan.judul = judul;
    }

    if (body.genre !== undefined) {
        const genre = typeof body.genre === 'string' ? body.genre.trim() : '';
        if (!genre) {
            return { error: 'Genre film tidak boleh kosong.' };
        }
        perubahan.genre = genre;
    }

    if (body.tahun !== undefined) {
        const tahun = parseTahunValid(body.tahun);
        if (tahun === null) {
            return {
                error: `Tahun rilis harus berupa bilangan bulat valid (${TAHUN_MIN}–${TAHUN_MAX}).`,
            };
        }
        perubahan.tahun = tahun;
    }

    if (body.rating !== undefined) {
        const rating = parseRatingValid(body.rating);
        if (rating === null) {
            return {
                error: `Rating film harus berupa angka antara ${RATING_MIN} sampai ${RATING_MAX}.`,
            };
        }
        perubahan.rating = rating;
    }

    if (body.tersedia !== undefined) {
        if (typeof body.tersedia !== 'boolean') {
            return { error: 'Field tersedia harus berupa boolean (true/false).' };
        }
        perubahan.tersedia = body.tersedia;
    }

    if (Object.keys(perubahan).length === 0) {
        return {
            error: 'Minimal satu field valid (judul, genre, tahun, rating, atau tersedia) wajib disertakan.',
        };
    }

    return { data: perubahan };
}
