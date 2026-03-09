import { useState } from "react";
import { Search, Stamp } from "lucide-react";
import DangoPlacedModal from "./DangoPlacedModal";
import InsufficientBalanceModal from "./InsufficientBalanceModal";
import { useAuth } from "../context/AuthContext";

interface DangoDetailsProps {
  lotteryId: string;
  slotPrice: number;
  totalSlots: number;
  onBack?: () => void;
  onGoToGames?: () => void;
}

export default function DangoDetails({ lotteryId, slotPrice, totalSlots, onGoToGames }: DangoDetailsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isInsufficientBalanceModalOpen, setIsInsufficientBalanceModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Track taken slots (ideally fetched from server, mocking here based on backend lack of specific slot tracking right now)
  const [takenNumbers] = useState<number[]>([]);
  
  const { user } = useAuth();
  const userBalance = user?.balance || 0;

  const handleDangoClick = async () => {
    const totalCost = slotPrice * selectedNumbers.length;
    
    if (userBalance < totalCost) {
      setIsInsufficientBalanceModalOpen(true);
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/tickets/purchase", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ 
          lotteryId, 
          quantity: selectedNumbers.length 
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Purchase failed");
      }

      // Success
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error purchasing ticket:", error);
      alert("Purchase failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleNumberClick = (num: number) => {
    if (takenNumbers.includes(num)) return;

    if (selectedNumbers.includes(num)) {
      setSelectedNumbers(selectedNumbers.filter((n) => n !== num));
    } else {
      if (selectedNumbers.length < 3) {
        setSelectedNumbers([...selectedNumbers, num]);
      }
    }
  };

  const renderPicks = () => {
    const picks = [];
    for (let i = 0; i < 3; i++) {
      if (selectedNumbers[i]) {
        picks.push(
          <span key={i} className="text-[#27CBA6] font-medium">
            {selectedNumbers[i]}
          </span>,
        );
      } else {
        picks.push(
          <span key={i} className="text-[#27CBA6]">
            _
          </span>,
        );
      }
    }
    return picks;
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-medium text-gray-900">
          Choose your Number
        </h2>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[#27CBA6]">
            <Stamp className="w-4 h-4" />
          </span>
          <span className="text-gray-600">Your Pick:</span>
          <div className="flex gap-1">{renderPicks()}</div>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for number"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
        />
      </div>

      <div className="flex items-center gap-6 mb-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#27CBA6]"></div>
          <span className="text-gray-600">Numbers available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-gray-900"></div>
          <span className="text-gray-600">Number Taken</span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-8">
        {Array.from({ length: totalSlots }, (_, i) => i + 1)
          .filter((num) => num.toString().includes(searchQuery))
          .map((num) => {
            const isTaken = takenNumbers.includes(num);
            const isSelected = selectedNumbers.includes(num);

            return (
              <button
                key={num}
                onClick={() => handleNumberClick(num)}
                disabled={isTaken}
                className={`
                  aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all
                  ${
                    isTaken
                      ? "bg-[#0A1E17] text-white cursor-not-allowed"
                      : isSelected
                        ? "bg-[#D4F5ED] text-[#27CBA6]"
                        : "bg-[#F8F9FA] text-gray-700 hover:bg-gray-200"
                  }
                `}
              >
                {num}
              </button>
            );
          })}
      </div>

      <div className="space-y-3">
        <button
          onClick={handleDangoClick}
          disabled={selectedNumbers.length === 0 || loading}
          className={`w-full py-4 rounded-xl font-medium transition-colors ${
            selectedNumbers.length > 0 && !loading
              ? "bg-[#111111] text-white hover:bg-black"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Purchasing..." : "Dango"}
        </button>
        <button className="w-full py-4 bg-[#27CBA6] text-white rounded-xl font-medium hover:bg-[#22b392] transition-colors">
          Top up your Account
        </button>
      </div>

      <DangoPlacedModal
        isOpen={isModalOpen}
        onGoToGames={() => {
          setIsModalOpen(false);
          if (onGoToGames) onGoToGames();
        }}
      />

      <InsufficientBalanceModal
        isOpen={isInsufficientBalanceModalOpen}
        onClose={() => setIsInsufficientBalanceModalOpen(false)}
        onTopUp={() => {
          setIsInsufficientBalanceModalOpen(false);
          // Handle top up logic here
        }}
        requiredAmount={`₦${(slotPrice * selectedNumbers.length).toLocaleString()}`}
      />
    </div>
  );
}
