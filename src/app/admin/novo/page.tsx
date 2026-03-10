"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

export default function NovoAnuncioPage() {
    const router = useRouter();
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [highlighted, setHighlighted] = useState(false);

    useEffect(() => {
        fetch("/api/categories")
            .then((res) => res.json())
            .then(setCategories)
            .catch(console.error);
    }, []);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);

            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (res.ok) {
                const data = await res.json();
                setImageUrl(data.url);
            } else {
                alert("Erro ao fazer upload da imagem");
            }
        } catch {
            alert("Erro ao fazer upload da imagem");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !description || !price || !categoryId || !imageUrl) {
            alert("Preencha todos os campos");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    description,
                    price: parseFloat(price),
                    categoryId,
                    imageUrl,
                    highlighted,
                }),
            });

            if (res.ok) {
                router.push("/admin");
                router.refresh();
            } else {
                alert("Erro ao criar produto");
            }
        } catch {
            alert("Erro ao criar produto");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-zinc-800 tracking-tight">
                    Criar Novo Anúncio
                </h1>
                <p className="text-sm text-zinc-400 mt-1">
                    Preencha as informações do produto
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl border border-zinc-200/60 p-6 sm:p-8 shadow-sm space-y-5"
            >
                {/* Name */}
                <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-zinc-700">
                        Nome do Produto
                    </Label>
                    <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Banner Lona 440g"
                        className="rounded-xl border-zinc-200"
                        required
                    />
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <Label
                        htmlFor="description"
                        className="text-sm font-medium text-zinc-700"
                    >
                        Descrição
                    </Label>
                    <Textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Descreva o produto em detalhes..."
                        className="rounded-xl border-zinc-200 min-h-[100px]"
                        required
                    />
                </div>

                {/* Price + Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label
                            htmlFor="price"
                            className="text-sm font-medium text-zinc-700"
                        >
                            Preço (R$)
                        </Label>
                        <Input
                            id="price"
                            type="number"
                            step="0.01"
                            min="0"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="89.90"
                            className="rounded-xl border-zinc-200"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-sm font-medium text-zinc-700">
                            Categoria
                        </Label>
                        <Select value={categoryId} onValueChange={(v) => setCategoryId(v ?? "")} required>
                            <SelectTrigger className="rounded-xl border-zinc-200">
                                <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                {categories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                    <Label className="text-sm font-medium text-zinc-700">
                        Imagem do Produto
                    </Label>
                    <div className="border-2 border-dashed border-zinc-200 rounded-xl p-6 text-center hover:border-zinc-300 transition-colors">
                        {imageUrl ? (
                            <div className="space-y-2">
                                <p className="text-sm text-emerald-600 font-medium">
                                    Imagem enviada com sucesso
                                </p>
                                <p className="text-xs text-zinc-400 break-all">{imageUrl}</p>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="rounded-xl"
                                    onClick={() => setImageUrl("")}
                                >
                                    Remover
                                </Button>
                            </div>
                        ) : (
                            <div>
                                <p className="text-sm text-zinc-400 mb-2">
                                    {uploading
                                        ? "Enviando..."
                                        : "Arraste ou clique para enviar uma imagem"}
                                </p>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    disabled={uploading}
                                    className="max-w-xs mx-auto"
                                />
                            </div>
                        )}
                    </div>
                </div>

                {/* Highlighted */}
                <div className="flex items-center gap-3">
                    <input
                        type="checkbox"
                        id="highlighted"
                        checked={highlighted}
                        onChange={(e) => setHighlighted(e.target.checked)}
                        className="w-4 h-4 rounded border-zinc-300 text-zinc-800 focus:ring-zinc-500"
                    />
                    <Label
                        htmlFor="highlighted"
                        className="text-sm font-medium text-zinc-700 cursor-pointer"
                    >
                        Marcar como destaque (Em Alta)
                    </Label>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        className="flex-1 rounded-xl border-zinc-200 text-zinc-500"
                        onClick={() => router.back()}
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="submit"
                        className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl"
                        disabled={loading}
                    >
                        {loading ? "Criando..." : "Criar Anúncio"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
