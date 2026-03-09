import { useState, useEffect } from "react";
import axios from "axios";
import { format } from "date-fns";

interface YourGamesProps {
  activeTab: "ongoing" | "history" | "my-dangos";
  onTabChange: (tab: "ongoing" | "history" | "my-dangos") => void;
  onGameClick?: (id: number) => void;
}

interface Ticket {
  _id: string;
  ticketNumber: string;
  status: string;
  createdAt: string;
  lottery: {
    _id: string;
    title: string;
    totalPrize: number;
    winningNumber?: string;
    drawDate?: string;
  };
}

export default function YourGames({
  activeTab,
  onTabChange,
  onGameClick,
}: YourGamesProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All Time");
  
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // My Dangos tab state
  interface CreatedDango {
    _id: string;
    title: string;
    totalPrize: number;
    slotPrice: number;
    slotCount: number;
    slotsLeft: number;
    status: string;
    inviteCode?: string;
    drawDate?: string;
  }
  const [myDangos, setMyDangos] = useState<CreatedDango[]>([]);
  const [myDangosLoading, setMyDangosLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    const fetchTickets = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/tickets/my-tickets", {
          headers: { Authorization: `Bearer ${token}` },
          params: {
            tab: activeTab,
            status: statusFilter,
            date: dateFilter,
          },
        });
        setTickets(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load tickets");
      } finally {
        setIsLoading(false);
      }
    };

    if (activeTab !== 'my-dangos') fetchTickets();
  }, [activeTab, statusFilter, dateFilter]);

  useEffect(() => {
    const fetchMyDangos = async () => {
      if (activeTab !== 'my-dangos') return;
      setMyDangosLoading(true);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/lotteries/my-created", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMyDangos(res.data);
      } catch {
        // silently fail
      } finally {
        setMyDangosLoading(false);
      }
    };
    fetchMyDangos();
  }, [activeTab]);

  const ongoingGames = tickets.filter(() => activeTab === 'ongoing').map((ticket) => ({
    id: ticket._id,
    lotteryId: ticket.lottery._id, // Add this to allow navigation to lottery
    totalPrize: `₦${ticket.lottery.totalPrize.toLocaleString()}`,
    slotsLeft: ticket.lottery.title, // Use title here, as slotsLeft isn't returned by default populate, or we can fetch it
    yourPick: ticket.ticketNumber,
  }));

  const historyGames = tickets.filter(() => activeTab === 'history').map((ticket) => ({
    id: ticket._id,
    lotteryId: ticket.lottery._id,
    prize: `₦${ticket.lottery.totalPrize.toLocaleString()}`,
    date: format(new Date(ticket.createdAt), "MMM dd, hh:mma"),
    prizeAmount: `₦${ticket.lottery.totalPrize.toLocaleString()}`,
    yourPick: ticket.ticketNumber,
    winningNumber: ticket.lottery.winningNumber || "-",
    status: ticket.status === "won" ? "Won" : "Lost",
    videoPending: false, // You might need a field for this if it's real
  }));

  return (
    <div className="px-4 max-w-4xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex bg-gray-50 p-1 rounded-xl w-full">
          <button
            onClick={() => onTabChange("ongoing")}
            className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all ${
              activeTab === "ongoing"
                ? "bg-white text-[#29C49F] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Ongoing Dango
          </button>
          <button
            onClick={() => onTabChange("history")}
            className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all ${
              activeTab === "history"
                ? "bg-white text-[#29C49F] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            History
          </button>
          <button
            onClick={() => onTabChange("my-dangos")}
            className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all ${
              activeTab === "my-dangos"
                ? "bg-white text-[#29C49F] shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            My Dangos
          </button>
        </div>
        {activeTab === "history" && (
          <div className="relative">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`p-3 border rounded-xl shadow-sm shrink-0 transition-colors ${
                isFilterOpen
                  ? "bg-[#29C49F] border-[#29C49F] text-white"
                  : "bg-white border-gray-100 text-gray-600"
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" y1="21" x2="4" y2="14"></line>
                <line x1="4" y1="10" x2="4" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12" y2="3"></line>
                <line x1="20" y1="21" x2="20" y2="16"></line>
                <line x1="20" y1="12" x2="20" y2="3"></line>
                <line x1="1" y1="14" x2="7" y2="14"></line>
                <line x1="9" y1="8" x2="15" y2="8"></line>
                <line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
            </button>

            {isFilterOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-gray-900 text-lg">Filter</h3>
                  <button
                    onClick={() => {
                      setStatusFilter("All");
                      setDateFilter("All Time");
                    }}
                    className="text-[#29C49F] text-sm font-medium hover:underline"
                  >
                    Clear all
                  </button>
                </div>

                <div className="mb-5">
                  <h4 className="text-sm font-bold text-gray-900 mb-3">
                    Status
                  </h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStatusFilter("All")}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        statusFilter === "All"
                          ? "bg-[#29C49F] text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setStatusFilter("Win")}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1 ${
                        statusFilter === "Win"
                          ? "bg-[#29C49F] text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                      Win
                    </button>
                    <button
                      onClick={() => setStatusFilter("Loss")}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1 ${
                        statusFilter === "Loss"
                          ? "bg-[#29C49F] text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="17" y1="7" x2="7" y2="17"></line>
                        <polyline points="17 17 7 17 7 7"></polyline>
                      </svg>
                      Loss
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    Date Range
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDateFilter("All Time")}
                      className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                        dateFilter === "All Time"
                          ? "bg-[#29C49F] text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      All Time
                    </button>
                    <button
                      onClick={() => setDateFilter("Today")}
                      className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                        dateFilter === "Today"
                          ? "bg-[#29C49F] text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Today
                    </button>
                    <button
                      onClick={() => setDateFilter("This Week")}
                      className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                        dateFilter === "This Week"
                          ? "bg-[#29C49F] text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      This Week
                    </button>
                    <button
                      onClick={() => setDateFilter("This Month")}
                      className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                        dateFilter === "This Month"
                          ? "bg-[#29C49F] text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      This Month
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="space-y-4 mb-12">
        {isLoading && (
          <div className="text-center py-10 text-gray-500">Loading tickets...</div>
        )}
        
        {error && (
          <div className="text-center py-4 text-red-500 bg-red-50 rounded-lg">{error}</div>
        )}

        {!isLoading && !error && activeTab === "ongoing" && ongoingGames.length === 0 && (
          <div className="text-center py-10 text-gray-500">No ongoing games found.</div>
        )}

        {!isLoading && !error && activeTab === "history" && historyGames.length === 0 && (
          <div className="text-center py-10 text-gray-500">No history found.</div>
        )}

        {!isLoading && !error && activeTab === "ongoing" &&
          ongoingGames.map((game) => (
            <div
              key={game.id}
              onClick={() => onGameClick?.(game.id as any)}
              className="relative bg-[#29C49F] rounded-2xl p-5 overflow-hidden cursor-pointer transition-transform active:scale-[0.98]"
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              ></div>

              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <div className="text-white/90 text-sm mb-1">
                    Total Prize (NGN)
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-white text-4xl font-bold tracking-tight">
                      {game.totalPrize}
                    </div>
                    <svg
                      className="w-4 h-4 text-white/80"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="text-white/90 text-sm">Winning Number</div>
                  <div className="w-10 h-10 rounded-xl border border-white/40 flex items-center justify-center bg-white/10 backdrop-blur-sm">
                    <svg
                      className="w-5 h-5 text-white/90"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex justify-between items-end mt-6">
                <div className="bg-white text-gray-700 px-3 py-1.5 rounded-md text-sm font-medium truncate max-w-[50%]">
                  {game.slotsLeft}
                </div>
                <div className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold">
                  Your Pick: {game.yourPick}
                </div>
              </div>
            </div>
          ))}

        {!isLoading && !error && activeTab === "history" &&
          historyGames.map((game) => (
            <div
              key={game.id}
              onClick={() => onGameClick?.(game.id as any)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer transition-transform active:scale-[0.98]"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="text-2xl font-bold text-gray-900">
                      {game.prize}
                    </div>
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="text-xs text-gray-500">{game.date}</div>
                </div>
                <div
                  className={`px-3 py-1 rounded-md text-xs font-bold text-white ${
                    game.status === "Won" ? "bg-[#29C49F]" : "bg-[#FF6B6B]"
                  }`}
                >
                  {game.status}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <div className="bg-white border border-gray-100 text-gray-600 px-4 py-2 rounded-xl text-sm shadow-sm">
                  Prize Amount: {game.prizeAmount}
                </div>
                {game.yourPick && (
                  <div className="bg-white border border-gray-100 text-gray-600 px-4 py-2 rounded-xl text-sm shadow-sm">
                    Your Pick: {game.yourPick}
                  </div>
                )}
                <div className="bg-white border border-gray-100 text-gray-600 px-4 py-2 rounded-xl text-sm shadow-sm flex items-center gap-1">
                  Winning Number:{" "}
                  <span className={`font-bold ml-1 ${game.status === "Won" ? "text-[#29C49F]" : "text-[#FF6B6B]"}`}>
                    {game.winningNumber}
                  </span>
                </div>
                {game.videoPending && (
                  <div className="bg-white border border-gray-100 text-[#F5A623] px-4 py-2 rounded-xl text-sm font-medium shadow-sm">
                    Video Pending
                  </div>
                )}
              </div>
            </div>
          ))}

        {/* ── My Dangos Tab ── */}
        {activeTab === "my-dangos" && myDangosLoading && (
          <div className="text-center py-10 text-gray-500">Loading your dangos...</div>
        )}
        {activeTab === "my-dangos" && !myDangosLoading && myDangos.length === 0 && (
          <div className="text-center py-10 text-gray-500">You haven't created any dangos yet.</div>
        )}
        {activeTab === "my-dangos" && !myDangosLoading &&
          myDangos.map((dango) => (
            <div
              key={dango._id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    ₦{dango.totalPrize.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{dango.title}</div>
                </div>
                <span
                  className={`px-3 py-1 rounded-md text-xs font-bold text-white ${
                    dango.status === "active"
                      ? "bg-[#29C49F]"
                      : dango.status === "completed"
                      ? "bg-gray-400"
                      : "bg-[#FF6B6B]"
                  }`}
                >
                  {dango.status.charAt(0).toUpperCase() + dango.status.slice(1)}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mt-2">
                <div className="bg-gray-50 text-gray-600 px-3 py-1.5 rounded-lg text-xs">
                  {dango.slotsLeft}/{dango.slotCount} slots left
                </div>
                <div className="bg-gray-50 text-gray-600 px-3 py-1.5 rounded-lg text-xs">
                  ₦{dango.slotPrice.toLocaleString()} / slot
                </div>
              </div>

              {dango.inviteCode && (
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 bg-gray-50 border border-dashed border-gray-200 rounded-xl px-4 py-2.5 flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium mr-2">Code</span>
                    <span className="font-mono font-bold text-gray-900 tracking-widest text-sm">
                      {dango.inviteCode}
                    </span>
                  </div>
                  <button
                    onClick={async () => {
                      await navigator.clipboard.writeText(dango.inviteCode!);
                      setCopiedCode(dango._id);
                      setTimeout(() => setCopiedCode(null), 2000);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                      copiedCode === dango._id
                        ? "bg-[#29C49F] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {copiedCode === dango._id ? "Copied!" : "Copy"}
                  </button>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
