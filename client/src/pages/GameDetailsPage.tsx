import { useNavigate, useParams } from "react-router-dom";
import GameDetailsView from "../components/GameDetailsView";

export default function GameDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  return (
    <GameDetailsView
      onBack={() => navigate("/your-games")}
      onWinnerClick={() => navigate(`/your-games/${id}/winner`)}
    />
  );
}
