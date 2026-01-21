import { cn } from "@/shared/lib/utils";
import { CircleCheck } from "lucide-react";
import React from "react";

interface Props {
    imageUrl: string;
    name: string;
    price: number;
    isActive?: boolean;
    onClickAddCart?: () => void;
    className?: string;
}

export const ComponentItem: React.FC<Props> = ({
    imageUrl,
    name,
    price,
    isActive,
    onClickAddCart,
    className,
}) => {
    return (
        <div className={cn(
            'flex items-center flex-col p-1 rounded-md w-32 text-center relative cursor-pointer shadow-md bg-white',
            { 'border border-primary': isActive },
            className
        )}
            onClick={onClickAddCart}>
            <div className="relative w-28 h-28 m-1.5">
                <img alt={name} src={imageUrl} className="absolute top-0 left-0 object-cover w-28 h-28" />
            </div>
            {isActive && <CircleCheck className="absolute top-1 right-1 text-primary bg-white rounded-full" />}
            <span className="text-xs mb-1">{name}</span>
            <span className="font-bold">{price} ₽</span>
        </div>
    )
};
