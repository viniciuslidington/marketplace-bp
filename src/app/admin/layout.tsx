"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/admin/login");
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-zinc-50">
            {/* Top bar */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-200/60">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/admin" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center">
                                <span className="text-white text-sm font-bold">M</span>
                            </div>
                            <span className="text-lg font-semibold text-zinc-800 tracking-tight">
                                Admin
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/"
                            className="text-sm font-medium text-zinc-400 hover:text-zinc-600 transition-colors"
                        >
                            Ver Loja
                        </Link>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleLogout}
                            className="rounded-xl text-zinc-500 border-zinc-200 hover:bg-zinc-50"
                        >
                            Sair
                        </Button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
        </div>
    );
}
