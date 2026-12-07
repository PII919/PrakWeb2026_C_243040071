'use client';

export default function ErrorInspirasi({ error, reset }) {
    return (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-950/30 p-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/20 text-2xl">
                ⚠️
            </div>
            <h2 className="text-lg font-bold text-rose-200">
                Gagal Memuat Inspirasi Camilan Nonton
            </h2>
            <p className="mt-1.5 text-sm text-rose-300/90">
                {error?.message || 'Terjadi kesalahan saat menghubungi API DummyJSON.'}
            </p>
            <button
                type="button"
                onClick={() => reset()}
                className="mt-5 cursor-pointer rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500"
            >
                Coba Muat Ulang
            </button>
        </div>
    );
}
