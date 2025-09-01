import { Product, ProductGroup } from "@/app/generated/prisma-client";

type IProduct = ProductGroup & { product: Product[]}