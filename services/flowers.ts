import { Product } from "@/app/generated/prisma-client"
import { axiosInstance } from "./instance"
import { ApiRoutes } from "./constants";

export const getComponents = async (): Promise<Product[]> => {
    return (await axiosInstance.get<Product[]>(ApiRoutes.FLOWERS)).data;
}