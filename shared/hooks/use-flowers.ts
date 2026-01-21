import React from "react";
import { Api } from "@/shared/services/api-client";
// import { Product } from "@/app/generated/prisma-client"

type FlowerItem = {//Pick<Product, 'id' | 'name'>;
    value: string;
    text: string;
}

interface ReturnProps {
    flower: FlowerItem[];
    loading: Boolean;
}

export const useFlowers = () => {
    const [flowers, setFlowers] = React.useState<ReturnProps['flower']>([]);
    const [loading, setLoading] = React.useState(true)

    React.useEffect(() => {
        async function fetchFlowers() {
            try {
                setLoading(true)
                const flowers = await Api.flowers.getComponents();
                setFlowers(flowers.map((flower) => ({ value: String(flower.id), text: flower.name })))
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false)
            }
        }

        fetchFlowers();
    }, [])

    
    return { flowers, loading }
}