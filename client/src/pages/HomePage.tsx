import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import DangoCard from "../components/DangoCard";
import { useAuth } from "../context/AuthContext";

interface Lottery {
  _id: string;
  title: string;
  totalPrize: number;
  slotCount: number;
  slotPrice: number;
  slotsLeft: number;
  drawDate?: string;
}

export default function HomePage() {
  const { isLoggedIn, openLoginModal } = useAuth();
  const navigate = useNavigate();
  const [games, setGames] = useState<Lottery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/lotteries");
        if (res.ok) {
          const data = await res.json();
          setGames(data);
        }
      } catch (error) {
        console.error("Failed to fetch games:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, []);

  const handleGameClick = (id: string) => {
    if (!isLoggedIn) {
      openLoginModal(`/game/${id}`);
      return;
    }
    navigate(`/game/${id}`);
  };

  return (
    <>
      <FilterBar />
      <div className="px-4 space-y-4 mb-12">
        {loading ? (
           <div className="flex justify-center p-8 text-gray-400">Loading games...</div>
        ) : games.length === 0 ? (
           <div className="flex justify-center p-8 text-gray-400">No active games available</div>
        ) : (
          games.map((game) => (
            <DangoCard
              key={game._id}
              totalPrize={`₦${game.totalPrize.toLocaleString()}`}
              slotCount={game.slotCount}
              slotPrice={`₦${game.slotPrice.toLocaleString()}`}
              slotsLeft={game.slotsLeft}
              drawDate={game.drawDate ? new Date(game.drawDate).toLocaleDateString() : undefined}
              onClick={() => handleGameClick(game._id)}
            />
          ))
        )}
      </div>
    </>
  );
}
