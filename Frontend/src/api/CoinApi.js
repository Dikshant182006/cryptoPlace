import { API_URL } from "../config";

export const fetchCoinDetails = async (
    coinId,
) => {
    const response = await fetch(`${API_URL}/api/coins/${coinId}`);

    if(!response.ok) {
        throw new Error(`Failed to fetch coin details: ${response.status}`);
    }

    return response.json();
}
