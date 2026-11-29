import { useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CoinContext } from "../../context/coinContext";
import LineChart from "../../src/linkChart/LineChart";
import { UseChart } from "../../src/hooks/UseChart";
import { useCoin } from "../../src/hooks/UseCoin";

const Coin = () => {
  const { coinId } = useParams();
  const navigate = useNavigate();
  const { currency } = useContext(CoinContext);

  const {
    data: historicalData,
    isLoading: isChartLoading,
    error: chartError,
  } = UseChart(coinId, currency.name, 10, "daily");

  const {
    data: coinDetails,
    isLoading: isCoinLoading,
    error: coinError,
  } = useCoin(coinId);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        navigate(-1);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [navigate]);

  // 1. Loading state
  if (isCoinLoading || isChartLoading) {
    return (
      <div className="spinner flex justify-center items-center h-[77vh]">
        <div className="spin border-2 p-5 rounded-3xl mr-5"></div>
      </div>
    );
  }

  // 2. Error state
  if (coinError || chartError) {
    return (
      <p className="text-white">
        Error: {coinError?.message || chartError?.message}
      </p>
    );
  }

  // 3. No data state
  if (!coinDetails || !historicalData?.prices?.length) {
    return (
      <p className="text-white">
        No coin or chart data available.
      </p>
    );
  }

  // 4. Success state
  return (
    <div className="coin flex flex-col h-[calc(100vh-90px)] w-full overflow-hidden p-4">
      <div className="coin-name flex flex-col items-center gap-2 shrink-0">
        <img
          src={coinDetails.image.large}
          className="w-14 h-14"
          alt={coinDetails.name}
        />

        <p className="font-bold text-xl text-white">
          {coinDetails.name} ({coinDetails.symbol.toUpperCase()})
        </p>
      </div>

      <div className="w-full flex-1 min-h-0 py-2">
        <LineChart historicalData={historicalData} />
      </div>
    </div>
  );
};

export default Coin;
