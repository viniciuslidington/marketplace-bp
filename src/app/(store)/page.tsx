import { prisma } from "@/lib/prisma";
import { HomeClient } from "./home-client";
import { Header } from "@/components/header";

export const dynamic = "force-dynamic";

export default async function HomePage() {
    const [products, categories] = await Promise.all([
        prisma.product.findMany({
            include: { category: true },
            orderBy: { createdAt: "desc" },
        }),
        prisma.category.findMany({
            orderBy: { name: "asc" },
        }),
    ]);

    return (
        <>
            <Header />
            <div className="max-w-7xl mx-auto px-6 py-8">
                <HomeClient products={products} categories={categories} />
            </div>
        </>
    );
}
