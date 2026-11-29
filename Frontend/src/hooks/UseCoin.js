import { useQuery } from "@tanstack/react-query"
import { fetchCoinDetails } from "../api/CoinApi"

export const useCoin = (
    coinId,
) => {
    return useQuery({
        queryKey: ["coinDetails", coinId],
        queryFn: () => fetchCoinDetails(
            coinId,
        )
    })
}