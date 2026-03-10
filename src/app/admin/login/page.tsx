"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
    const router = useRouter();
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user, password }),
            });

            if (!res.ok) {
                const data = await res.json();
                setError(data.error || "Erro ao fazer login");
                return;
            }

            router.push("/admin");
            router.refresh();
        } catch {
            setError("Erro de conexão");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-6">
            <div className="w-full max-w-sm">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-lg font-bold">M</span>
                    </div>
                    <h1 className="text-xl font-bold text-zinc-800 tracking-tight">
                        Área Administrativa
                    </h1>
                    <p className="text-sm text-zinc-400 mt-1">
                        Acesse o painel de gerenciamento
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl border border-zinc-200/60 p-6 shadow-sm space-y-4"
                >
                    <div className="space-y-2">
                        <Label htmlFor="user" className="text-sm font-medium text-zinc-700">
                            Usuário
                        </Label>
                        <Input
                            id="user"
                            type="text"
                            placeholder="admin"
                            value={user}
                            onChange={(e) => setUser(e.target.value)}
                            className="rounded-xl border-zinc-200 focus:border-zinc-400 focus:ring-zinc-400"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label
                            htmlFor="password"
                            className="text-sm font-medium text-zinc-700"
                        >
                            Senha
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="rounded-xl border-zinc-200 focus:border-zinc-400 focus:ring-zinc-400"
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-500 bg-red-50 rounded-xl px-3 py-2">
                            {error}
                        </p>
                    )}

                    <Button
                        type="submit"
                        className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl h-11 font-medium transition-all duration-200"
                        disabled={loading}
                    >
                        {loading ? "Entrando..." : "Entrar"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
