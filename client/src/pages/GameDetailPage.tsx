import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DangoCard from "../components/DangoCard";
import DangoDetails from "../components/DangoDetails";

interface Lottery {
  _id: string;
  title: string;
  totalPrize: number;
  slotCount: number;
  slotPrice: number;
  slotsLeft: number;
  drawDate?: string;
}

export default function GameDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [game, setGame] = useState<Lottery | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/lotteries/${id}`);
        if (res.ok) {
          const data = await res.json();
          setGame(data);
        }
      } catch (error) {
        console.error("Failed to fetch game:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchGame();
  }, [id]);

  if (loading) {
    return <div className="px-4 py-12 text-center text-gray-500">Loading game...</div>;
  }

  if (!game) {
    return (
      <div className="px-4 py-12 text-center text-gray-500">
        Game not found.
      </div>
    );
  }

  return (
    <div className="px-4 mb-12">
      <DangoCard
        totalPrize={`₦${game.totalPrize.toLocaleString()}`}
        slotCount={game.slotCount}
        slotPrice={`₦${game.slotPrice.toLocaleString()}`}
        slotsLeft={game.slotsLeft}
        drawDate={game.drawDate ? new Date(game.drawDate).toLocaleDateString() : undefined}
        onClick={() => navigate("/")}
      />
      <DangoDetails
        lotteryId={game._id}
        slotPrice={game.slotPrice}
        totalSlots={game.slotCount}
        onBack={() => navigate("/")}
        onGoToGames={() => navigate("/your-games")}
      />
    </div>
  );
}
