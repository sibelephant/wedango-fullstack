import {
  ChevronLeft,
  ChevronDown,
  Users,
  MessageCircle,
  Trophy,
} from "lucide-react";

interface GameDetailsViewProps {
  onBack: () => void;
  onWinnerClick?: () => void;
}

export default function GameDetailsView({
  onBack,
  onWinnerClick,
}: GameDetailsViewProps) {
  const participants = [
    {
      id: 1,
      name: "Temitope Salami",
      isYou: true,
      isWinner: true,
      date: "Oct 28, 09:53PM",
      pick: 29,
      avatar:
        "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      id: 2,
      name: "Temilade Ben",
      isYou: false,
      isWinner: false,
      date: "Oct 28, 09:53PM",
      pick: 25,
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      id: 3,
      name: "Temitope Salami",
      isYou: false,
      isWinner: false,
      date: "Oct 28, 09:53PM",
      pick: 80,
      avatar:
        "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      id: 4,
      name: "Temilade Ben",
      isYou: false,
      isWinner: false,
      date: "Oct 28, 09:53PM",
      pick: 12,
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      id: 5,
      name: "Temilade Ben",
      isYou: false,
      isWinner: false,
      date: "Oct 28, 09:53PM",
      pick: 40,
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      id: 6,
      name: "Temilade Ben",
      isYou: false,
      isWinner: false,
      date: "Oct 28, 09:53PM",
      pick: 38,
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
    },
  ];

  return (
    <div className="px-4 pb-12 max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-sm font-medium mb-6 hover:bg-gray-200 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> BACK
      </button>

      {/* Game Header Card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#27CBA6] p-6 text-white shadow-sm mb-6">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        ></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-1 text-teal-50 text-sm mb-1">
                <span>Total Prize (NGN)</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <div className="text-4xl font-bold">₦100,000</div>
            </div>

            <div className="flex flex-col items-end">
              <span className="text-teal-50 text-sm mb-1">Winning Number</span>
              <div className="w-12 h-12 bg-transparent rounded-xl flex items-center justify-center border border-white/30 backdrop-blur-md text-xl font-bold">
                80
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="bg-white text-teal-800 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm">
              Deadline: Oct 28, 2025
            </div>
            <div className="bg-[#111111] text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm">
              Your Pick: #42
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex justify-between text-center mb-4">
          <div>
            <div className="text-[10px] font-bold text-gray-500 tracking-wider mb-1 uppercase">
              Slots Filled
            </div>
            <div className="text-lg font-bold text-gray-900">100/100</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-gray-500 tracking-wider mb-1 uppercase">
              Slots Left
            </div>
            <div className="text-lg font-bold text-[#27CBA6]">0</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-gray-500 tracking-wider mb-1 uppercase">
              Slots Price
            </div>
            <div className="text-lg font-bold text-gray-900">N2000</div>
          </div>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-[#27CBA6] w-full rounded-full"></div>
        </div>
      </div>

      {/* Winner Banner */}
      {onWinnerClick && (
        <button
          onClick={onWinnerClick}
          className="w-full mb-5 flex items-center justify-between bg-linear-to-r from-[#0F2E27] to-[#0BAE89] text-white rounded-2xl p-4 shadow-md active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-yellow-300" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm">🎉 You Won!</div>
              <div className="text-white/70 text-xs">
                Tap to claim your prize
              </div>
            </div>
          </div>
          <ChevronLeft className="w-5 h-5 rotate-180 text-white/70" />
        </button>
      )}

      {/* Tabs */}
      <div className="flex border-b border-gray-100 mb-4">
        <button className="flex-1 py-4 flex items-center justify-center gap-2 text-[#27CBA6] font-medium border-b-2 border-[#27CBA6]">
          <Users className="w-4 h-4" />
          Participants
        </button>
        <button className="flex-1 py-4 flex items-center justify-center gap-2 text-gray-400 font-medium hover:text-gray-600 transition-colors">
          <MessageCircle className="w-4 h-4" />
          Chat
        </button>
      </div>

      {/* Participants List */}
      <div className="space-y-3 mb-8">
        {participants.map((p) => (
          <div
            key={p.id}
            className={`flex items-center justify-between p-4 rounded-xl border ${
              p.isWinner
                ? "border-[#27CBA6] bg-[#F0FDF9]"
                : "border-gray-100 bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <img
                src={p.avatar}
                alt={p.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900 text-sm">
                    {p.name}
                  </span>
                  {p.isYou && (
                    <span className="bg-[#27CBA6] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      You
                    </span>
                  )}
                  {p.isWinner && (
                    <span className="bg-[#27CBA6] text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      WINNER 🏆
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{p.date}</div>
              </div>
            </div>
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm border ${
                p.isWinner
                  ? "bg-[#27CBA6] text-white border-[#27CBA6]"
                  : "bg-white text-gray-900 border-gray-200"
              }`}
            >
              #{p.pick}
            </div>
          </div>
        ))}
      </div>

      <button className="w-full bg-[#D4F5ED] text-[#02231B] font-semibold py-4 rounded-xl shadow-sm hover:bg-teal-100 transition-colors text-sm tracking-wide uppercase">
        Meet our Winners
      </button>
    </div>
  );
}
