import { API_URL } from "../config"

export const fetchCoinChart = async (
    coinId,
    currency,
    days = 10,
    interval = "daily"
) => {
    const response = await fetch(
        `${API_URL}/api/coins/${coinId}/chart?currency=${currency}&days=${days}&interval=${interval}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch coin data");
    }

    return await response.json();
}
