import React from "react";
import Link from "next/link";
import { Title } from "./title";
import { Button } from "../ui";
import { Plus } from "lucide-react";

interface Props {
    id: number;
    name: string;
    components?: [];
    price: number;
    imageUrl: string;
    className?: string;
}

type Item = {
    id: number;
    isActive: boolean;
    name?: string | null;
};

function componentsToString(items: Item[] | undefined | null) {
    if (!Array.isArray(items) || items.length === 0) return '';

    const normalizeName = (s: string): string => s.trim();

    const capitalize = (s: string): string =>
        s.length === 0 ? '' : s[0].toUpperCase() + s.slice(1);

    const lower = (s: string): string => s.toLowerCase();

    const activeNames = items
        .filter(Boolean)
        .filter((it) => it.isActive)
        .map((it) => normalizeName(String(it.name ?? '')))
        .filter((n) => n.length > 0);

    if (activeNames.length === 0) return '';

    const first = capitalize(lower(activeNames[0]));
    const rest = activeNames.slice(1).map(lower);

    return rest.length ? `${first}, ${rest.join(', ')}` : first;
}

export const ProductCard: React.FC<Props> = ({ id, name, price, imageUrl, components, className }) => {
    const description = componentsToString(components)

    return (
        <div className={className}>
            <Link href={`/product/${id}`}>
                <div className="flex justify-center p-6 bg-secondary rounded-lg h-[260px] relative">
                    <img className="absolute rounded-lg w-[100%] h-[100%] top-0 left-0 object-cover" src={imageUrl} alt={name} />
                </div>

                <Title text={name} size="sm" className="mb-1 mt-3 font-bold" />

                {description && (
                    <p className="text-sm text-gray-400">
                        {description}
                    </p>
                )}

                <div className="flex justify-between items-center mt-4">
                    <span className="text-[20px]">
                        от <b>{price} ₽</b>
                    </span>

                    <Button variant='secondary' className="text-base font-bold">
                        <Plus size={20} className="mr-1" />
                        Добавить
                    </Button>
                </div>
            </Link>
        </div>
    )
}