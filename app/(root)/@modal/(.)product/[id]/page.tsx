// Когда добавляешь параллельный роут (модальное окно) нужно перезагружать проект
import { ChooseProductModal } from "@/components/shared";
import { prisma } from "@/prisma/prisma-client"
import { notFound } from "next/navigation"

export default async function ProductModalPage({ params: { id } }: { params: { id: string } }) {
    const product = await prisma.product.findFirst({
        where: {
            id: Number(id)
        },
        include: {
            components: true,
        }
    })

    console.log('product', product);
    
    if(!product) {
        return notFound()
    }

    return <ChooseProductModal product={product}/>
}