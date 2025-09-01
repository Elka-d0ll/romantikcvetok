import { hashSync } from "bcrypt";
import { prisma } from "./prisma-client";
import { categories, product } from "./constant";

// Генерация данных
async function up() {
    await prisma.user.createMany({
        data: [
            {
                fullName: "User",
                email: "user@test.ru",
                password: hashSync("user", 10),
                varified: new Date(),
                role: "USER",
            },
            {
                fullName: "Admin",
                email: "admin@rest.ru",
                password: hashSync("admin", 10),
                varified: new Date(),
                role: "ADMIN",
            },
        ]
    })

    await prisma.category.createMany({
        data: categories
    })

    await prisma.productGroup.createMany({
        data: [
            { name: "Букет роз" }
        ]
    })

    await prisma.product.createMany({
        data: product
    })

    await prisma.product.update({
        where: { id: 12 },
        data: {
            components: {
                connect: [{ id: 1 }, { id: 2 }, { id: 3 }],
            },
        }
    })
        await prisma.product.update({
        where: { id: 13 },
        data: {
            components: {
                connect: [{ id: 4 }, { id: 5 }],
            },
        }
    })

    await prisma.cart.createMany({
        data: [
            {
                userId: 1,
                totoalAmount: 0,
                token: '111111',
            },
            {
                userId: 2,
                totoalAmount: 0,
                token: '222222',
            },
        ]
    })

    await prisma.cartItem.createMany({
        data: [
            {
                cartId: 1,
                productId: 1,
                quantity: 1,
            },
            {
                cartId: 1,
                productId: 6,
                quantity: 6,
            },
            {
                cartId: 2,
                productId: 2,
                quantity: 1,
            },
        ]
    })
}

// Очистка данных
async function down() {
    // Удаление всех записей из таблицы User
    // await prisma.user.deleteMany();

    // Если нужно сбросить автоинкремент, используйте raw-запрос
    await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "ProductGroup" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Product" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Cart" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "CartItem" RESTART IDENTITY CASCADE`;
}

// Запуск очистки и генерации
async function main() {
    try {
        await down();
        await up();
    } catch (e) {
        console.error(e);
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.log(e);
        await prisma.$disconnect();
        process.exit(1);
    })