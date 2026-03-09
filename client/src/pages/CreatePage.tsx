import { useNavigate } from "react-router-dom";
import CreateDango from "../components/CreateDango";

export default function CreatePage() {
  const navigate = useNavigate();
  return <CreateDango onBack={() => navigate("/")} />;
}
