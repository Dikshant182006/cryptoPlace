import { useQuery } from "@tanstack/react-query"
import { fetchCoinChart } from "../api/ChartApi"

export const UseChart = (
    coinId,
    currency,
    days = 10,
    interval = "daily",
) => {
    return useQuery({
        queryKey: ["coinChart", coinId, currency, days, interval],
        queryFn: () => fetchCoinChart(
            coinId, 
            currency,
            days, 
            interval,
        )
    })
}
