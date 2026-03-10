"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Category {
    id: string;
    name: string;
    slug: string;
}

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    highlighted: boolean;
    category: Category;
}

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [filter, setFilter] = useState<string>("all");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([
                    fetch("/api/products"),
                    fetch("/api/categories"),
                ]);
                const prodData = await prodRes.json();
                const catData = await catRes.json();
                setProducts(prodData);
                setCategories(catData);
            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredProducts =
        filter === "all"
            ? products
            : products.filter((p) => p.category.slug === filter);

    const handleDelete = async (id: string) => {
        if (!confirm("Tem certeza que deseja excluir este produto?")) return;

        try {
            await fetch(`/api/products/${id}`, { method: "DELETE" });
            setProducts((prev) => prev.filter((p) => p.id !== id));
        } catch (error) {
            console.error("Erro ao deletar:", error);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-6 h-6 border-2 border-zinc-300 border-t-zinc-800 rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-800 tracking-tight">
                        Produtos
                    </h1>
                    <p className="text-sm text-zinc-400 mt-1">
                        {products.length} produtos cadastrados
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <Select value={filter} onValueChange={(v) => setFilter(v ?? "all")}>
                        <SelectTrigger className="w-48 rounded-xl border-zinc-200">
                            <SelectValue placeholder="Filtrar por categoria" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                            <SelectItem value="all">Todas as categorias</SelectItem>
                            {categories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.slug}>
                                    {cat.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Link
                        href="/admin/novo"
                        className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl px-5 h-8 text-sm font-medium transition-colors"
                    >
                        Criar Novo Anúncio
                    </Link>
                </div>
            </div>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl border border-zinc-200/60 overflow-hidden shadow-sm group"
                        >
                            <div className="relative aspect-3/2 bg-zinc-100">
                                <Image
                                    src={product.imageUrl}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                                {product.highlighted && (
                                    <Badge className="absolute top-3 right-3 bg-amber-500/90 text-white text-[10px]">
                                        Destaque
                                    </Badge>
                                )}
                            </div>

                            <div className="p-4">
                                <h3 className="text-sm font-semibold text-zinc-800 truncate">
                                    {product.name}
                                </h3>
                                <p className="text-xs text-zinc-400 mt-0.5">
                                    {product.category.name}
                                </p>
                                <p className="text-sm font-bold text-zinc-800 mt-2">
                                    R$ {product.price.toFixed(2).replace(".", ",")}
                                </p>

                                <div className="mt-3 flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="flex-1 rounded-xl text-xs text-zinc-500 border-zinc-200 hover:bg-zinc-50"
                                        onClick={() => handleDelete(product.id)}
                                    >
                                        Excluir
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex items-center justify-center h-64 bg-white rounded-2xl border border-zinc-200/60">
                    <p className="text-sm text-zinc-400">Nenhum produto encontrado.</p>
                </div>
            )}
        </div>
    );
}
