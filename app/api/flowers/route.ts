import { prisma } from "@/prisma/prisma-client";
import { NextResponse } from "next/server";

export async function GET() {
    const flowers = await prisma.product.findMany({
        where: {
            categoryId: 6
        }
    })

    return NextResponse.json(flowers);
};