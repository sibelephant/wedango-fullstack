import { Info, Lock, Calendar, ChevronDown } from "lucide-react";

interface DangoCardProps {
  totalPrize: string;
  slotCount: number;
  slotPrice?: string;
  slotsLeft?: number;
  drawDate?: string;
  onClick?: () => void;
}

export default function DangoCard({
  totalPrize,
  slotCount,
  slotPrice,
  slotsLeft,
  drawDate,
  onClick,
}: DangoCardProps) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-[#27CBA6] p-6 text-white shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
      onClick={onClick}
    >
      {/* Pattern Overlay (simplified) */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      ></div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-1 text-teal-50 text-sm mb-1">
              <span>Total Prize (NGN)</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold">{totalPrize}</span>
              <Info className="w-4 h-4 text-teal-100 opacity-70 hover:opacity-100" />
            </div>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-teal-50 text-sm mb-1">Winning Number</span>
            <div className="w-12 h-12 bg-[#34BB9D] rounded-xl flex items-center justify-center border border-white/30 backdrop-blur-md">
              <Lock className="w-6 h-6 text-white " />
            </div>
          </div>
        </div>

        {/* Chips Row */}
        <div className="flex flex-wrap gap-3 mt-6">
          <div className="bg-white/90 text-teal-800 text-xs font-normal px-3 py-1.5 rounded-lg shadow-sm">
            No. of Slots: {slotCount}
          </div>

          {slotPrice && (
            <div className="bg-white/90 text-teal-800 text-xs font-normal px-3 py-1.5 rounded-lg shadow-sm border-2 border-transparent hover:border-teal-500 transition-colors">
              Slot Price: {slotPrice}
            </div>
          )}

          {slotsLeft !== undefined && (
            <div className="bg-white/90 text-teal-800 text-xs font-normal px-3 py-1.5 rounded-lg shadow-sm">
              Slots Left: {slotsLeft}
            </div>
          )}
        </div>

        {drawDate && (
          <div className="mt-4 flex items-center gap-1.5 text-teal-50 text-xs">
            <Calendar className="w-3.5 h-3.5" />
            <span>Draw Date: {drawDate}</span>
          </div>
        )}
      </div>
    </div>
  );
}
