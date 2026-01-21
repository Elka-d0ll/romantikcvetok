import { cn } from "@/shared/lib/utils";
import React from "react";

interface Props {
    className?: string;
    imageUrl: string;
    size: 'XS' | 'S' | 'M' | 'L' | 'XL';
}

export const ProductImage: React.FC<Props> = ({ className, imageUrl, size }) => {
    return (
        <div className={cn('flex items-center justify-center flex-1 relative w-full', className)}>
            <img
                src={imageUrl}
                title={size}
                alt="Logo"
                className={cn('relative left-0 top-0 transition-all x-10 duration-300 rounded-full', {
                    'w-[340px] h-[340px]': size === 'XS',
                    'w-[370px] h-[370px]': size === 'S',
                    'w-[400px] h-[400px]': size === 'M',
                    'w-[430px] h-[430px]': size === 'L',
                    'w-[470px] h-[470px]': size === 'XL',
                })}
            />

            {/* разметка по кругу */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed border-2 rounded-full border-gray-300 w-[470px] h-[470px]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed border-2 rounded-full border-gray-250 w-[430px] h-[430px]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed border-2 rounded-full border-gray-200 w-[400px] h-[400px]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dotted border-2 rounded-full border-gray-150 w-[370px] h-[370px]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dotted border-2 rounded-full border-gray-100 w-[340px] h-[340px]" />

        </div>
    )
};
