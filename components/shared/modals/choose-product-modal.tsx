'use client';

import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Product } from "@/app/generated/prisma-client";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { ChooseProductForm } from "../choose-product-form";

interface Props {
    product: Product;
    className?: string;
}

export const ChooseProductModal: React.FC<Props> = ({ product, className }) => {
    const router = useRouter()
    const isGroupedForm = product

    return (
        <Dialog open={Boolean(product)} onOpenChange={() => router.back()}>
            <DialogContent className={cn(
                "p-0 w-[1060px] min-w-[1060px] min-h-[500px] bg-white overflow-hidden",
                className
            )}>
                <ChooseProductForm imageUrl={product.imageUrl} name={product.name} components={[]} />
            </DialogContent>
        </Dialog>
    )
};
