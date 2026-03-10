"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { ProductCard } from "@/components/product-card";
import { ProductModal } from "@/components/product-modal";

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
    categoryId: string;
    category: Category;
}

interface HomeClientProps {
    products: Product[];
    categories: Category[];
}

export function HomeClient({ products, categories }: HomeClientProps) {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    const filteredProducts = activeCategory
        ? products.filter((p) => p.category.slug === activeCategory)
        : products;

    const highlightedProducts = products.filter((p) => p.highlighted);

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
        setModalOpen(true);
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            <Sidebar
                categories={categories}
                highlightedProducts={highlightedProducts}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            <main className="flex-1 min-w-0">
                {/* Title */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-zinc-800 tracking-tight">
                        {activeCategory
                            ? categories.find((c) => c.slug === activeCategory)?.name ||
                            "Produtos"
                            : "Todos os Produtos"}
                    </h1>
                    <p className="text-sm text-zinc-400 mt-1">
                        {filteredProducts.length}{" "}
                        {filteredProducts.length === 1
                            ? "produto encontrado"
                            : "produtos encontrados"}
                    </p>
                </div>

                {/* Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onClick={() => handleProductClick(product)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-64 bg-white rounded-2xl border border-zinc-200/60">
                        <p className="text-sm text-zinc-400">
                            Nenhum produto encontrado nesta categoria.
                        </p>
                    </div>
                )}
            </main>

            <ProductModal
                product={selectedProduct}
                open={modalOpen}
                onOpenChange={setModalOpen}
            />
        </div>
    );
}
