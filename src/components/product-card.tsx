"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
    product: {
        id: string;
        name: string;
        description: string;
        price: number;
        imageUrl: string;
        category: {
            name: string;
        };
    };
    onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
    return (
        <button
            onClick={onClick}
            className="group text-left bg-white rounded-2xl border border-zinc-200/60 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-zinc-300 focus:ring-offset-2"
        >
            {/* Image */}
            <div className="relative aspect-3/2 overflow-hidden bg-zinc-100">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-zinc-800 leading-snug line-clamp-2">
                        {product.name}
                    </h3>
                    <Badge
                        variant="secondary"
                        className="shrink-0 text-[10px] px-2 py-0.5 bg-zinc-100 text-zinc-500 font-medium"
                    >
                        {product.category.name}
                    </Badge>
                </div>

                <p className="mt-2 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {product.description}
                </p>

                <div className="mt-4 flex items-end justify-between">
                    <div>
                        <p className="text-[10px] text-zinc-400 uppercase tracking-wider">
                            A partir de
                        </p>
                        <p className="text-lg font-bold text-zinc-800 tracking-tight">
                            R$ {product.price.toFixed(2).replace(".", ",")}
                        </p>
                    </div>

                    <span className="text-xs font-medium text-zinc-400 group-hover:text-zinc-600 transition-colors duration-200">
                        Ver detalhes →
                    </span>
                </div>
            </div>
        </button>
    );
}
