import { useNavigate } from "react-router-dom";
import WinnerView from "../components/WinnerView";

export default function WinnerPage() {
  const navigate = useNavigate();
  return <WinnerView onBack={() => navigate("/your-games")} />;
}
