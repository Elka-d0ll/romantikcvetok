export const mapSize = {
    'XS': '20-30 см',
    'S': '30-40 см',
    'M': '40-60 см',
    'L': '60-80 см',
    'XL': '80-100 см',
} as const;

export const mapType = {
    'Упаковка': '0',
    'Лента': '1',
} as const;

export const Sizes = Object.entries(mapSize).map(([name, value]) => ({
    name, value
}))

export const Types = Object.entries(mapType).map(([name, value]) => ({
    name, value
}))

export type ProductSize = keyof typeof mapSize
export type ProductType = keyof typeof mapType