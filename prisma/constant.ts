const randomNumber = (min: number, max: number) => {
    return Math.floor(Math.random() + (max - min) * 10 + min * 10) / 10
}

export const categories = [
    { name: "Монобукеты" },
    { name: "Сборные букеты" },
    { name: "Свадебные букеты" },
    { name: "Kids" },
    { name: "Композиции и корзины" },
    { name: "Цветы" },
    { name: "Материалы" },
]

export const product = [
    {
        name: "Розы",
        price: randomNumber(289, 900),
        imageUrl: "https://avatars.mds.yandex.net/get-mpic/4553373/img_id811589383346252578.jpeg/orig",
        categoryId: 6,
    },
    {
        name: "Куст. розы",
        price: randomNumber(289, 900),
        imageUrl: "https://static.tildacdn.com/stor3462-6333-4961-b664-623263666431/95000611.jpg",
        categoryId: 6,
    },
    {
        name: "Альтромерия",
        price: randomNumber(289, 900),
        imageUrl: "https://static.tildacdn.com/stor3462-6333-4961-b664-623263666431/95000611.jpg",
        categoryId: 6,
    },
    {
        name: "Гиацинт",
        price: randomNumber(289, 900),
        imageUrl: "https://avatars.mds.yandex.net/get-mpic/4553373/img_id811589383346252578.jpeg/orig",
        categoryId: 6,
    },
    {
        name: "Гербера",
        price: randomNumber(289, 900),
        imageUrl: "https://static.tildacdn.com/stor3462-6333-4961-b664-623263666431/95000611.jpg",
        categoryId: 6,
    },
    {
        name: "Диантусы",
        price: randomNumber(289, 900),
        imageUrl: "https://avatars.mds.yandex.net/get-mpic/4553373/img_id811589383346252578.jpeg/orig",
        categoryId: 6,
    },
    {
        name: "Хризантема",
        price: randomNumber(289, 900),
        imageUrl: "https://static.tildacdn.com/stor3462-6333-4961-b664-623263666431/95000611.jpg",
        categoryId: 6,
    },
    {
        name: "Куст. хризантема",
        price: randomNumber(289, 900),
        imageUrl: "https://static.tildacdn.com/stor3462-6333-4961-b664-623263666431/95000611.jpg",
        categoryId: 6,
    },
    {
        name: "Эустома",
        price: randomNumber(289, 900),
        imageUrl: "https://static.tildacdn.com/stor3462-6333-4961-b664-623263666431/95000611.jpg",
        categoryId: 6,
    },
    {
        name: "Упаковочная бумага",
        price: randomNumber(30, 150),
        imageUrl: "https://main-cdn.sbermegamarket.ru/big2/hlr-system/211/034/859/042/515/3/600017490623b1.jpg",
        categoryId: 7,
    },
    {
        name: "Упаковочная бумага",
        price: randomNumber(30, 150),
        imageUrl: "https://avatars.mds.yandex.net/i?id=0dbee5e0e526c91f54924ff05683f148_l-5220726-images-thumbs&n=13",
        categoryId: 7,
    },
    {
        name: "Букет роз",
        price: randomNumber(2000, 5000),
        imageUrl: "https://content3.flowwow-images.com/data/flowers/1000x1000/82/1572022094_30128882.jpg",
        categoryId: 1,
        groupId: 1,
    },
    {
        name: "Букет сборный",
        price: randomNumber(2000, 5000),
        imageUrl: "https://www.florea.cz/foto/vbnGalerie/r/rosa-pink-athena-50cm-l-ds71o.webp",
        categoryId: 2,
        groupId: 1,
    },
].map((obj, index) => ({ id: index + 1, ...obj }))
