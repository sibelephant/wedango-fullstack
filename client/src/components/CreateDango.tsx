import { useState } from "react";
import { ChevronLeft, Search, Stamp, Lock, Globe, Eye, EyeOff } from "lucide-react";
import DangoCreatedModal from "./DangoCreatedModal";
import PrivateDangoModal from "./PrivateDangoModal";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface CreateDangoProps {
  onBack: () => void;
}

export default function CreateDango({ onBack }: CreateDangoProps) {
  const navigate = useNavigate();

  // Mode toggle
  const [dangoType, setDangoType] = useState<"public" | "private">("private");

  // Form state
  const [slotPrize, setSlotPrize] = useState("");
  const [numberOfSlots, setNumberOfSlots] = useState("");
  const [deadline, setDeadline] = useState("");
  const [timeline, setTimeline] = useState("");
  const [invitePassword, setInvitePassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);

  // Async state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Success state
  const [isPublicSuccessOpen, setIsPublicSuccessOpen] = useState(false);
  const [privateResult, setPrivateResult] = useState<{
    inviteCode: string;
    shareUrl: string;
  } | null>(null);

  const totalNumbers = 55;

  const handleNumberClick = (num: number) => {
    if (selectedNumbers.includes(num)) {
      setSelectedNumbers(selectedNumbers.filter((n) => n !== num));
    } else if (selectedNumbers.length < 3) {
      setSelectedNumbers([...selectedNumbers, num]);
    }
  };

  const isFormValid =
    slotPrize && numberOfSlots && deadline && selectedNumbers.length > 0;

  const totalPrize =
    slotPrize && numberOfSlots
      ? parseFloat(slotPrize) * parseFloat(numberOfSlots)
      : 0;

  const formattedDeadline = deadline
    ? new Date(deadline).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const handleCreate = async () => {
    if (!isFormValid) return;

    setIsLoading(true);
    setError(null);

    const token = localStorage.getItem("token");
    const authHeader = { Authorization: `Bearer ${token}` };

    try {
      if (dangoType === "private") {
        const res = await axios.post(
          "http://localhost:5000/api/lotteries/private",
          {
            slotPrice: parseFloat(slotPrize),
            slotCount: parseFloat(numberOfSlots),
            drawDate: new Date(`${deadline}T${timeline || "00:00"}`).toISOString(),
            invitePassword: invitePassword || undefined,
            creatorPicks: selectedNumbers,
          },
          { headers: authHeader }
        );
        setPrivateResult({
          inviteCode: res.data.inviteCode,
          shareUrl: res.data.shareUrl,
        });
      } else {
        // Public — admin only
        await axios.post(
          "http://localhost:5000/api/lotteries",
          {
            title: "Dango Draw",
            totalPrize,
            slotCount: parseFloat(numberOfSlots),
            slotPrice: parseFloat(slotPrize),
            drawDate: new Date(`${deadline}T${timeline || "00:00"}`).toISOString(),
            creatorPicks: selectedNumbers,
          },
          { headers: authHeader }
        );
        setIsPublicSuccessOpen(true);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create Dango. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="px-4 pb-12">
        {/* Back */}
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-gray-600 text-sm mb-5 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>BACK</span>
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">Create a Dango</h1>

        {/* Public / Private Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
          <button
            onClick={() => setDangoType("private")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              dangoType === "private"
                ? "bg-white text-[#29C49F] shadow-sm"
                : "text-gray-500"
            }`}
          >
            <Lock className="w-4 h-4" />
            Private
          </button>
          <button
            onClick={() => setDangoType("public")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              dangoType === "public"
                ? "bg-white text-[#29C49F] shadow-sm"
                : "text-gray-500"
            }`}
          >
            <Globe className="w-4 h-4" />
            Public
          </button>
        </div>

        {/* Escrow note for private dangos */}
        {dangoType === "private" && slotPrize && numberOfSlots && (
          <div className="mb-5 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
            <strong>Prize Pool Escrow:</strong> ₦{totalPrize.toLocaleString()} will be locked from your balance to guarantee the winner's payout. You'll earn it back as players fill slots.
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-5 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="space-y-5 mb-8">
          {/* Slot Prize */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Slot Price
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₦</span>
              <input
                type="number"
                placeholder="Enter amount"
                value={slotPrize}
                onChange={(e) => setSlotPrize(e.target.value)}
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
              />
            </div>
          </div>

          {/* Number of Slots */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Number of Slots
            </label>
            <input
              type="number"
              placeholder="Enter"
              value={numberOfSlots}
              onChange={(e) => setNumberOfSlots(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
            />
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Deadline
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
            />
          </div>

          {/* Timeline */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Draw Time
            </label>
            <input
              type="time"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
            />
          </div>

          {/* Invite Password (private only) */}
          {dangoType === "private" && (
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Invite Password <span className="text-gray-400 normal-case font-normal">(optional)</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Leave blank for no password"
                  value={invitePassword}
                  onChange={(e) => setInvitePassword(e.target.value)}
                  className="w-full px-4 pr-12 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Number Picker */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Your Picks</h2>
              <p className="text-xs text-gray-400 mt-0.5">Choose up to 3 numbers</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Stamp className="w-4 h-4 text-[#27CBA6]" />
              <div className="flex gap-1">
                {[0, 1, 2].map((i) =>
                  selectedNumbers[i] !== undefined ? (
                    <span key={i} className="text-[#27CBA6] font-semibold">{selectedNumbers[i]}</span>
                  ) : (
                    <span key={i} className="text-[#27CBA6]">_</span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="relative mb-5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for number"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
            />
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: totalNumbers }, (_, i) => i + 1)
              .filter((num) => num.toString().includes(searchQuery))
              .map((num) => {
                const isSelected = selectedNumbers.includes(num);
                const isDisabled = !isSelected && selectedNumbers.length >= 3;
                return (
                  <button
                    key={num}
                    onClick={() => handleNumberClick(num)}
                    disabled={isDisabled}
                    className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                      isSelected
                        ? "bg-[#D4F5ED] text-[#27CBA6] ring-1 ring-[#27CBA6]"
                        : isDisabled
                        ? "bg-[#F8F9FA] text-gray-300 cursor-not-allowed"
                        : "bg-[#F8F9FA] text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Create Button */}
        <button
          onClick={handleCreate}
          disabled={!isFormValid || isLoading}
          className="w-full mt-6 bg-black text-white py-4 rounded-2xl font-semibold text-base disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-900 transition-colors"
        >
          {isLoading
            ? "Creating..."
            : dangoType === "private"
            ? "Create Private Dango"
            : "Create Public Dango"}
        </button>
      </div>

      {/* Public success modal */}
      {isPublicSuccessOpen && (
        <DangoCreatedModal
          numberOfSlots={numberOfSlots}
          slotPrize={slotPrize}
          totalPrize={totalPrize.toLocaleString()}
          dueDate={formattedDeadline ?? deadline}
          onViewDango={() => {
            setIsPublicSuccessOpen(false);
            onBack();
          }}
        />
      )}

      {/* Private success modal */}
      {privateResult && (
        <PrivateDangoModal
          inviteCode={privateResult.inviteCode}
          shareUrl={privateResult.shareUrl}
          onViewMyDangos={() => {
            setPrivateResult(null);
            navigate("/your-games");
          }}
        />
      )}
    </>
  );
}
