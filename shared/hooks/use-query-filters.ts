// Отвечает за сохранение query параметров в routing

import React from "react";
import { useRouter } from "next/navigation";
import qs from 'qs'
import { Filters } from "./use-filter-state";

export const useQueryFilters = (filters: Filters) => {
    const router = useRouter();

    React.useEffect(() => {

        const params = {
            ...filters.prices,
            colors: Array.from(filters.colors),
            sizes: Array.from(filters.sizes),
            flowers: Array.from(filters.selectedFlowers),
        }

        const queryString = qs.stringify(params, {
            arrayFormat: 'comma'
        });

        router.push(`?${queryString}`, {
            scroll: false,
        })

    }, [
        filters.colors,
        filters.prices,
        filters.selectedFlowers,
        filters.sizes,
        router
    ])
}