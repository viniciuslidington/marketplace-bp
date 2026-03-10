import Link from "next/link";

export function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-200/60">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center">
                        <span className="text-white text-sm font-bold">M</span>
                    </div>
                    <span className="text-lg font-semibold text-zinc-800 tracking-tight">
                        Marketplace
                    </span>
                </Link>

                <nav className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="text-sm font-medium text-zinc-500 hover:text-zinc-800 transition-colors duration-200"
                    >
                        Produtos
                    </Link>
                    <Link
                        href="/admin/login"
                        className="text-sm font-medium text-zinc-400 hover:text-zinc-600 transition-colors duration-200"
                    >
                        Admin
                    </Link>
                </nav>
            </div>
        </header>
    );
}
