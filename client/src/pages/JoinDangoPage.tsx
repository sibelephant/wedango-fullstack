import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Lock, AlertCircle, ChevronLeft } from "lucide-react";
import axios from "axios";

interface DangoDetails {
  _id: string;
  title: string;
  totalPrize: number;
  slotPrice: number;
  slotCount: number;
  slotsLeft: number;
  drawDate?: string;
  inviteCode: string;
  invitePassword?: string;
  createdBy?: { name: string; avatar?: string };
}

export default function JoinDangoPage() {
  const { code } = useParams<{ code?: string }>();
  const navigate = useNavigate();

  const [inputCode, setInputCode] = useState(code?.toUpperCase() || "");
  const [password, setPassword] = useState("");
  const [dango, setDango] = useState<DangoDetails | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-lookup if code came from URL
  useEffect(() => {
    if (code) handleLookup(code.toUpperCase());
  }, []);

  const handleLookup = async (lookupCode?: string) => {
    const codeToUse = lookupCode || inputCode.trim().toUpperCase();
    if (!codeToUse) return;

    setIsLoading(true);
    setError(null);
    setDango(null);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/lotteries/invite/${codeToUse}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data: DangoDetails = res.data;

      // If the backend indicates a password is set, we need to prompt
      // (the password field is stripped from the response, so we check via a flag or separate call)
      setDango(data);
      setNeedsPassword(false); // password verification happens on buy
    } catch (err: any) {
      setError(err.response?.data?.message || "Dango not found. Check your invite code.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoin = async () => {
    if (!dango) return;

    // If there's a password field provided, verify it first
    if (needsPassword && !password) {
      setError("Please enter the invite password.");
      return;
    }

    if (needsPassword) {
      try {
        const token = localStorage.getItem("token");
        await axios.post(
          `http://localhost:5000/api/lotteries/invite/${dango.inviteCode}/verify-password`,
          { password },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch {
        setError("Incorrect password.");
        return;
      }
    }

    // Navigate to the game detail / ticket purchase page
    navigate(`/game/${dango._id}`);
  };

  const formatPrize = (n: number) => `₦${n.toLocaleString()}`;
  const formatDate = (d?: string) =>
    d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "TBD";

  return (
    <div className="px-4 max-w-lg mx-auto py-6">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-600 text-sm mb-6 hover:text-gray-900 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>BACK</span>
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">Join a Private Dango</h1>
      <p className="text-gray-500 text-sm mb-8">Enter your invite code to see the dango details</p>

      {/* Code Input */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="ENTER CODE"
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value.toUpperCase())}
          maxLength={10}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 font-mono text-center text-xl font-bold tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
        />
        <button
          onClick={() => handleLookup()}
          disabled={!inputCode || isLoading}
          className="px-5 py-3 bg-[#29C49F] text-white rounded-xl font-semibold disabled:opacity-40 hover:bg-[#22b392] transition-colors"
        >
          {isLoading ? "..." : "Find"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-4 bg-red-50 text-red-600 rounded-xl text-sm mb-6 border border-red-100">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Dango Details */}
      {dango && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-[#29C49F] p-5">
            <div className="flex items-center gap-2 mb-1">
              <Lock className="w-4 h-4 text-white/80" />
              <span className="text-white/80 text-xs font-medium uppercase tracking-wide">Private Dango</span>
            </div>
            <div className="text-white text-3xl font-black">{formatPrize(dango.totalPrize)}</div>
            <div className="text-white/70 text-sm mt-1">Total Prize Pool</div>
          </div>

          {/* Details */}
          <div className="p-5 space-y-3">
            {dango.createdBy && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Created by</span>
                <span className="font-semibold text-gray-900">{dango.createdBy.name}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Slot Price</span>
              <span className="font-semibold text-gray-900">{formatPrize(dango.slotPrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Slots Left</span>
              <span className={`font-semibold ${dango.slotsLeft <= 5 ? "text-red-500" : "text-gray-900"}`}>
                {dango.slotsLeft} / {dango.slotCount}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Draw Date</span>
              <span className="font-semibold text-gray-900">{formatDate(dango.drawDate)}</span>
            </div>
          </div>

          {/* Password input if needed */}
          {needsPassword && (
            <div className="px-5 pb-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Invite Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#27CBA6]/20 focus:border-[#27CBA6] transition-all"
              />
            </div>
          )}

          {/* Join Button */}
          <div className="px-5 pb-5">
            <button
              onClick={handleJoin}
              className="w-full py-4 bg-black text-white rounded-2xl font-semibold hover:bg-gray-900 transition-colors"
            >
              Buy a Slot — {formatPrize(dango.slotPrice)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
