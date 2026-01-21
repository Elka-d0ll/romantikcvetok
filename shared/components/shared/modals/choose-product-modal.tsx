'use client';

import React from "react";
import { Dialog, DialogContent } from "@/shared/components/ui/dialog";
import { cn } from "@/shared/lib/utils";
import { useRouter } from "next/navigation";
import { ChooseProductForm } from "../choose-product-form";
import { ProductWithRelations } from "@/@types/prisma";
import { notFound } from "next/navigation"
import { DialogTitle } from "@radix-ui/react-dialog";
import { ChooseAssenbledProductForm } from "../choose-assembled-product-form";

interface Props {
    productGroup: ProductWithRelations;
    selectedProductId: number;
    className?: string;
}

export const ChooseProductModal: React.FC<Props> = ({ productGroup, className, selectedProductId }) => {
    const router = useRouter()
    const isGroupedType = productGroup?.variants.length > 1

    const product = productGroup?.variants.find(i => i.id === selectedProductId)
    
    if (!product) {
        return notFound();
    }

    return (
        <Dialog open={Boolean(product)} onOpenChange={() => router.back()}>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogContent className={cn(
                "p-0 w-[1060px] min-w-[1060px] min-h-[500px] bg-white overflow-hidden",
                className
            )}>
                {
                    isGroupedType
                        ? <ChooseAssenbledProductForm imageUrl={product.imageUrl} name={productGroup.name} components={product.components}/>
                        : <ChooseProductForm imageUrl={product.imageUrl} name={productGroup.name} />
                }
            </DialogContent>
        </Dialog>
    )
};
