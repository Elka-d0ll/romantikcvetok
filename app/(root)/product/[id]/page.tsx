import { Container, GroupVariants, Title } from "@/shared/components/shared";
import { ProductImage } from "@/shared/components/shared";
import { prisma } from "@/prisma/prisma-client"
import { notFound } from "next/navigation"

export default async function ProductPage({ params: { id } }: { params: { id: string } }) {
    const product = await prisma.product.findFirst({ where: { id: Number(id) } })

    if (!product) {
        return notFound();
    }

    return (
        <Container className="flex flex-col my-10">
            <div className="flex flex-1">
                <ProductImage imageUrl={product.imageUrl} size="S" />

                <div className="w-[490px] bg-[#FCFCFC] p-7">
                    <Title text={product.name} size="md" className="font-extrabold mb-1" />

                    <p className="text-gray-400">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam inventore dolor ipsa enim corrupti aperiam ullam alias fuga aspernatur qui repellendus quidem, laborum perferendis, doloremque dolore assumenda animi. Facere, optio!</p>

                    <GroupVariants
                        items={[
                            { name: '5 шт.', value: '1', disabled: true },
                            { name: '7 шт.', value: '2' },
                            { name: '9 шт.', value: '3' },
                            { name: '11 шт.', value: '4' },

                        ]}
                        selectedValue="3"
                    />
                </div>
            </div>
        </Container>
    )
}