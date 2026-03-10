import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
    // Upsert categories
    const banner = await prisma.category.upsert({
        where: { slug: "banner" },
        update: {},
        create: { name: "Banner", slug: "banner" },
    });

    const impressao = await prisma.category.upsert({
        where: { slug: "impressao" },
        update: {},
        create: { name: "Impressão", slug: "impressao" },
    });

    const cartao = await prisma.category.upsert({
        where: { slug: "cartao-de-visita" },
        update: {},
        create: { name: "Cartão de Visita", slug: "cartao-de-visita" },
    });

    const camiseta = await prisma.category.upsert({
        where: { slug: "camisetas" },
        update: {},
        create: { name: "Camisetas", slug: "camisetas" },
    });

    // Seed products
    const products = [
        {
            name: "Banner Lona 440g",
            description:
                "Banner em lona de alta qualidade 440g, impressão full color com acabamento em bastão e corda. Ideal para fachadas e eventos.",
            price: 89.9,
            imageUrl: "https://placehold.co/600x400/f4f4f5/27272a?text=Banner+440g",
            categoryId: banner.id,
            highlighted: true,
        },
        {
            name: "Banner Wind Flag",
            description:
                "Wind banner com estrutura em fibra de vidro e impressão sublimática. Modelo gota, perfeito para PDV.",
            price: 149.9,
            imageUrl:
                "https://placehold.co/600x400/f4f4f5/27272a?text=Wind+Banner",
            categoryId: banner.id,
            highlighted: false,
        },
        {
            name: "Impressão A3 Premium",
            description:
                "Impressão em papel couché 300g formato A3 com acabamento brilhante ou fosco. Cores vibrantes e alta definição.",
            price: 12.5,
            imageUrl:
                "https://placehold.co/600x400/f4f4f5/27272a?text=Impressão+A3",
            categoryId: impressao.id,
            highlighted: true,
        },
        {
            name: "Flyer A5 — Pacote 1000un",
            description:
                "Flyers em couché 150g, impressão frente e verso, 4x4 cores. Corte reto incluso.",
            price: 189.0,
            imageUrl: "https://placehold.co/600x400/f4f4f5/27272a?text=Flyer+A5",
            categoryId: impressao.id,
            highlighted: false,
        },
        {
            name: "Cartão de Visita Clássico",
            description:
                "Cartão de visita em couché 300g, 4x4 cores, laminação fosca frente. Pacote com 1000 unidades.",
            price: 79.9,
            imageUrl:
                "https://placehold.co/600x400/f4f4f5/27272a?text=Cartão+Visita",
            categoryId: cartao.id,
            highlighted: true,
        },
        {
            name: "Cartão de Visita Premium",
            description:
                "Cartão em papel especial 350g com hot stamping dourado e laminação soft touch. 500 unidades.",
            price: 199.9,
            imageUrl:
                "https://placehold.co/600x400/f4f4f5/27272a?text=Cartão+Premium",
            categoryId: cartao.id,
            highlighted: false,
        },
        {
            name: "Camiseta Algodão 30.1",
            description:
                "Camiseta 100% algodão penteado 30.1, estampa silk screen até 3 cores. Mínimo 20 peças.",
            price: 34.9,
            imageUrl:
                "https://placehold.co/600x400/f4f4f5/27272a?text=Camiseta+30.1",
            categoryId: camiseta.id,
            highlighted: true,
        },
        {
            name: "Camiseta Dry-Fit Sublimação",
            description:
                "Camiseta em malha dry-fit com sublimação total, ideal para uniformes e eventos esportivos. Mínimo 10 peças.",
            price: 49.9,
            imageUrl:
                "https://placehold.co/600x400/f4f4f5/27272a?text=Camiseta+Dry-Fit",
            categoryId: camiseta.id,
            highlighted: false,
        },
    ];

    for (const product of products) {
        await prisma.product.create({ data: product });
    }

    console.log("✅ Seed concluído com sucesso!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
