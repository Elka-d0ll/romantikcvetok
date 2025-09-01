import { Product } from "@/app/generated/prisma-client";
import { cn } from "@/lib/utils";
import React from "react";
import { ProductImage } from "./product-image";
import { Title } from "./title";
import { Button } from "../ui";

interface Props {
  imageUrl: string;
  name: string;
  components: any[];
  className?: string;
  onClickAdd?: VoidFunction;
}

export const ChooseProductForm: React.FC<Props> = ({
  name,
  components,
  imageUrl,
  onClickAdd,
  className
}) => {
  const textDetails = 'XS | розы, куст розы, альстамерии'
  const totalPrice = 2990

  return (
    <div className={cn(className, 'flex flex-1')}>
      <div className='flex items-center justify-center flex-1 relative w-full'>
        <img
          src={imageUrl}
          alt={name}
          className='relative left-2 top-2 transition-all z-10 duration-300 w-[350px] h-[350px]'
        />
      </div>

      <div className="w-[490px] bg-[#F7F6F5] p-7">
        <Title text={name} size="md" className="font-extrabold mt-1" />

        <p className="text-gray-400">{textDetails}</p>

        <Button
          className="h-[55px] px-10 text-base rounded-[10px] w-full mt-10">
          Добавыить в корзину за {totalPrice} ₽
        </Button>
      </div>
    </div>
  )
};
