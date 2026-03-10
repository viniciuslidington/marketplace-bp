"use client";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface Category {
    id: string;
    name: string;
    slug: string;
}

interface Product {
    id: string;
    name: string;
    price: number;
}

interface SidebarProps {
    categories: Category[];
    highlightedProducts: Product[];
    activeCategory: string | null;
    onCategoryChange: (slug: string | null) => void;
}

export function Sidebar({
    categories,
    highlightedProducts,
    activeCategory,
    onCategoryChange,
}: SidebarProps) {
    return (
        <aside className="w-full lg:w-72 shrink-0">
            <div className="bg-white rounded-2xl border border-zinc-200/60 p-6 sticky top-6 shadow-sm">
                {/* Logo / Title */}
                <h2 className="text-lg font-semibold text-zinc-800 tracking-tight">
                    Categorias
                </h2>

                <nav className="mt-4 flex flex-col gap-1">
                    <button
                        onClick={() => onCategoryChange(null)}
                        className={cn(
                            "text-left px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                            activeCategory === null
                                ? "bg-zinc-900 text-white shadow-sm"
                                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-800"
                        )}
                    >
                        Todos os Produtos
                    </button>

                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => onCategoryChange(cat.slug)}
                            className={cn(
                                "text-left px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                                activeCategory === cat.slug
                                    ? "bg-zinc-900 text-white shadow-sm"
                                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-800"
                            )}
                        >
                            {cat.name}
                        </button>
                    ))}
                </nav>

                <Separator className="my-5" />

                {/* Em Alta */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <h3 className="text-sm font-semibold text-zinc-800">Em Alta</h3>
                        <Badge
                            variant="secondary"
                            className="text-[10px] px-1.5 py-0 bg-zinc-100 text-zinc-500"
                        >
                            Destaque
                        </Badge>
                    </div>

                    <ul className="space-y-2">
                        {highlightedProducts.map((product) => (
                            <li key={product.id}>
                                <div className="px-3 py-2 rounded-xl bg-zinc-50 hover:bg-zinc-100 transition-colors duration-200 cursor-default">
                                    <p className="text-sm font-medium text-zinc-700 truncate">
                                        {product.name}
                                    </p>
                                    <p className="text-xs text-zinc-400 mt-0.5">
                                        a partir de{" "}
                                        <span className="font-semibold text-zinc-600">
                                            R$ {product.price.toFixed(2).replace(".", ",")}
                                        </span>
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </aside>
    );
}
