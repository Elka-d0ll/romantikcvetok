import { Product, Size } from "@/app/generated/prisma-client";
import { cn } from "@/shared/lib/utils";
import React from "react";
import { ProductImage } from "./product-image";
import { Title } from "./title";
import { Button } from "../ui";
import { GroupVariants } from "./group-variants";
import { ProductSize, ProductType, Sizes, Types } from "@/shared/constants/product";
import { ComponentItem } from "./component-item";
import { useSet } from "react-use";

interface Props {
  imageUrl: string;
  name: string;
  components: any[];
  className?: string;
  onClickAdd?: VoidFunction;
}

export const ChooseAssenbledProductForm: React.FC<Props> = ({
  name,
  components,
  imageUrl,
  onClickAdd,
  className
}) => {
  const [size, setSize] = React.useState<ProductSize>('M')
  const [type, setType] = React.useState<ProductType>('Упаковка')

  const [selectedComponents, {toggle: addComponent}] = useSet(new Set<number>([]))

  const textDetails = 'XS | розы, куст розы, альстамерии'
  const totalPrice = 2990

  return (
    <div className={cn(className, 'flex flex-1')}>
      <ProductImage imageUrl={imageUrl} size={size} />

      <div className="w-[490px] bg-[#F7F6F5] p-7">
        <Title text={name} size="md" className="font-extrabold mb-1" />

        <p className="text-gray-400">{textDetails}</p>

        <div className="flex flex-col gap-3 mt-5">
          <GroupVariants
            items={Sizes}
            selectedValue={size}
            onClick={value => setSize(String(value) as ProductSize)}
          />

          <GroupVariants
            items={Types}
            selectedValue={type}
            onClick={value => setType(String(value) as ProductType)}
          />

          <div className="bg-gray-50 p-5 rounded-md h-[420px] overflow-auto scrollbar mt-3">
            <div className="grid grid-cols-3 gap-3">
              {components.map(component => (
                <ComponentItem
                  key={component.id}
                  name={component.name}
                  price={component.price}
                  imageUrl={component.imageUrl}
                  onClickAddCart={() => addComponent(component.id)}
                  isActive={selectedComponents.has(component.id)}
                />
              ))}
            </div>
          </div>

        </div>


        <Button
          className="h-[55px] px-10 text-base rounded-[18px] w-full mt-10">
          Добаыить в корзину за {totalPrice} ₽
        </Button>
      </div>
    </div>
  )
};
