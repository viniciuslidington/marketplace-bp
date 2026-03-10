import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const products = await prisma.product.findMany({
        where: category ? { category: { slug: category } } : undefined,
        include: { category: true },
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(products);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, description, price, imageUrl, categoryId, highlighted } = body;

        if (!name || !description || !price || !imageUrl || !categoryId) {
            return NextResponse.json(
                { error: "Campos obrigatórios: name, description, price, imageUrl, categoryId" },
                { status: 400 }
            );
        }

        const product = await prisma.product.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                imageUrl,
                categoryId,
                highlighted: highlighted || false,
            },
            include: { category: true },
        });

        return NextResponse.json(product, { status: 201 });
    } catch {
        return NextResponse.json(
            { error: "Erro ao criar produto" },
            { status: 500 }
        );
    }
}
