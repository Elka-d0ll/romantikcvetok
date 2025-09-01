// Этот хук отвечает за хранение состояния фильтрации

import React from "react";
import { useSet } from "react-use";
import { useSearchParams } from "next/navigation";

interface PriceProps {
    priceFrom?: number;
    priceTo?: number;
}

interface QueryFilters extends PriceProps {
    colors: string;
    sizes: string;
    flowers: string;
}

export interface Filters {
    prices: PriceProps;
    colors: Set<string>;
    sizes: Set<string>;
    selectedFlowers: Set<string>;
}

interface ReturnProps extends Filters {
    setPrices: (name: keyof PriceProps, value: number) => void;
    setColors: (value: string) => void;
    setSizes: (value: string) => void;
    setSelectedFlowers: (value: string) => void;
}

export const useFilterState = (): ReturnProps => {
    const searchParams = useSearchParams() as unknown as Map<keyof QueryFilters, string>;


    const [selectedFlowers, { toggle: toggleFlowers }] = useSet(
        new Set<string>(searchParams.get('flowers')?.split(','))
    )

    const [prices, setPrices] = React.useState<PriceProps>({
        priceFrom: Number(searchParams.get('priceFrom')) || undefined,
        priceTo: Number(searchParams.get('priceTo')) || undefined,
    })
    const updatePrice = (name: keyof PriceProps, value: number) => {
        setPrices((prevPrice) => ({ ...prevPrice, [name]: value }))
    }

    const [sizes, { toggle: toggleSizes }] = useSet(new Set<string>(
        searchParams.has('sizes')
            ? searchParams.get('sizes')?.split(',')
            : []
    ))

    const [colors, { toggle: toggleColors }] = useSet(new Set<string>(
        searchParams.has('colors')
            ? searchParams.get('colors')?.split(',')
            : []
    ))

    return {
        prices,
        colors,
        sizes,
        selectedFlowers,
        setPrices: updatePrice,
        setColors: toggleColors,
        setSizes: toggleSizes,
        setSelectedFlowers: toggleFlowers,
    }
}