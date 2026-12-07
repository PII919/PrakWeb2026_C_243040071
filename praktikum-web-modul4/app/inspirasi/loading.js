export default function LoadingInspirasi() {
    return (
        <div className="space-y-6">
            <div className="h-36 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/80" />
            <p className="animate-pulse text-sm font-semibold text-amber-400">
                Sedang menyiapkan inspirasi camilan nonton dari API publik...
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div
                        key={n}
                        className="h-52 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/70"
                    />
                ))}
            </div>
        </div>
    );
}
