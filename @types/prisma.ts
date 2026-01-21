import { Product, ProductGroup } from "@/app/generated/prisma-client";

export type ProductWithRelations = ProductGroup & { variants: Product[]}