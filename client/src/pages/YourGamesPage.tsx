import { useState } from "react";
import { useNavigate } from "react-router-dom";
import YourGames from "../components/YourGames";

export default function YourGamesPage() {
  const [activeTab, setActiveTab] = useState<"ongoing" | "history" | "my-dangos">("ongoing");
  const navigate = useNavigate();

  return (
    <YourGames
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onGameClick={(id) => navigate(`/your-games/${id}`)}
    />
  );
}
