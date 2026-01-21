'use client';

import React from "react";
import { Title } from "./title";
import { Input } from "../ui";
import { RangeSlider } from "./range-slider";
import { CheckboxFiltersGroup } from "./checkbox-filters-group";
import { useFlowers, useFilterState, useQueryFilters } from "@/shared/hooks";

interface Props {
    className?: string;
}

export const Filters: React.FC<Props> = ({ className }) => {
    const { flowers, loading } = useFlowers()
    const filters = useFilterState()

    useQueryFilters(filters);

    const updatePrices = (prices: number[]) => {
        filters.setPrices('priceFrom', prices[0])
        filters.setPrices('priceTo', prices[1])
    }

    return (
        <div className={className}>
            <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />

            <CheckboxFiltersGroup
                name="sizes"
                className="mt-5"
                title="Размеры"
                onClickCheckbox={filters.setSizes}
                selectedValues={filters.sizes}
                items={[
                    { text: 'XS', value: 'XS' },
                    { text: 'S', value: 'S' },
                    { text: 'M', value: 'M' },
                    { text: 'L', value: 'L' },
                    { text: 'XL', value: 'XL' },
                ]}
            />

            <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
                <p className="font-bold mb-3">Цена от и до:</p>
                <div className="flex gap-3 mb-5">
                    <Input
                        type="number"
                        placeholder={String(filters.prices.priceFrom || 0)}
                        min={0}
                        max={7000}
                        step={100}
                        value={String(filters.prices.priceFrom || '')}
                        onChange={(e) => filters.setPrices('priceFrom', Number(e.target.value))}
                    />
                    <Input
                        type="number"
                        placeholder={String(filters.prices.priceTo || 7000)}
                        min={0}
                        max={7000}
                        step={100}
                        value={String(filters.prices.priceTo || '')}
                        onChange={(e) => filters.setPrices('priceTo', Number(e.target.value))}
                    />
                </div>

                <RangeSlider
                    min={0}
                    max={7000}
                    step={100}
                    value={[filters.prices.priceFrom || 0, filters.prices.priceTo || 7000]}
                    onValueChange={updatePrices}
                />
            </div>

            <CheckboxFiltersGroup
                title="Цветы"
                name="components"
                className="mt-5"
                limit={6}
                defaultItems={flowers.slice(0, 6)}
                items={flowers}
                loading={loading}
                onClickCheckbox={filters.setSelectedFlowers}
                selectedValues={filters.selectedFlowers}
            />

            <CheckboxFiltersGroup
                title="Цветовая гамма"
                name="colors"
                limit={12}
                className="mt-5"
                items={[
                    { text: 'Белая', value: '#ffedecff' },
                    { text: 'Розовая', value: '#ffbfbfff' },
                    { text: 'Красная', value: '#b32727ff' },
                    { text: 'Оранжевая', value: '#ff7d32ff' },
                    { text: 'Желтая', value: '#ffd415ff' },
                    { text: 'Зеленая', value: '#639b1bff' },
                    { text: 'Синяя', value: '#6769fdff' },
                    { text: 'Фиолетовая', value: '#961cfaff' },
                ]}
                onClickCheckbox={filters.setColors}
                selectedValues={filters.colors}
            />
        </div>
    )
}