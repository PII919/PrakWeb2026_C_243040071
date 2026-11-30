// app/kontak/page.js
import Link from 'next/link';

export const metadata = {
    title: 'Kontak — CineKatalog',
};

export default function KontakPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Kontak CineKatalog</h1>
                <p className="mt-2 text-slate-600">
                    Ada pertanyaan, saran, atau ingin berkolaborasi dengan kami?
                    Jangan ragu untuk menghubungi tim CineKatalog.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">📧 Email Kami</h2>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        <li>Umum: info@cinekatalog.id</li>
                        <li>Konten: konten@cinekatalog.id</li>
                        <li>Teknis: dev@cinekatalog.id</li>
                    </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">🏢 Alamat Kantor</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Gedung Teknik Informatika, Lt. 2<br />
                        Jl. Dr. Setiabudi No.193, Bandung<br />
                        Jawa Barat 40153
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">🕐 Jam Operasional</h2>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        <li>Senin - Jumat: 09.00 - 18.00 WIB</li>
                        <li>Sabtu: 09.00 - 15.00 WIB</li>
                        <li>Minggu & Hari Libur: Tutup</li>
                    </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">🌐 Media Sosial</h2>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        <li>Instagram: @cinekatalog</li>
                        <li>Twitter: @cinekatalog_id</li>
                        <li>YouTube: CineKatalog Channel</li>
                    </ul>
                </div>
            </div>

            <Link
                href="/film"
                className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
                Lihat Katalog Film
            </Link>
        </div>
    );
}
