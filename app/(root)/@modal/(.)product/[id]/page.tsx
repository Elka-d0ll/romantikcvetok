// Когда добавляешь параллельный роут (модальное окно) нужно перезагружать проект
import { ChooseProductModal } from "@/shared/components/shared";
import { prisma } from "@/prisma/prisma-client"
import { notFound } from "next/navigation"

type PageProps = { params: { id: string } };

export default async function ProductModalPage(props: Awaited<PageProps>) {
    const { id } = await props.params;
    
    const selectedProduct = await prisma.product.findUnique({
        where: { id: Number(id) },
        include: { components: true }
    });

    if (!selectedProduct) {
        return notFound();
    }

    if (!selectedProduct.groupId) {
        const fallbackGroup = {
            id: 0,
            name: 'Без группы',
            createdAt: selectedProduct.createdAt,
            updatedAt: selectedProduct.updatedAt,
            variants: [selectedProduct]
        };
        return <ChooseProductModal productGroup={fallbackGroup} selectedProductId={selectedProduct.id}/>;
    }

    const groupWithProducts = await prisma.productGroup.findUnique({
        where: { id: Number(selectedProduct.groupId) },
        include: {
            variants: {
                include: { components: true }
            }
        }
    });

    if (!groupWithProducts) {
        return notFound();
    }
    
    return <ChooseProductModal productGroup={groupWithProducts} selectedProductId={selectedProduct.id} />;
}