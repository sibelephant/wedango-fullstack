import { useState } from "react";
import { CheckCircle2, Copy, Check } from "lucide-react";

interface DangoCreatedModalProps {
  numberOfSlots: string;
  slotPrize: string;
  totalPrize: string;
  dueDate: string;
  onViewDango: () => void;
}

export default function DangoCreatedModal({
  numberOfSlots,
  slotPrize,
  totalPrize,
  dueDate,
  onViewDango,
}: DangoCreatedModalProps) {
  const [copied, setCopied] = useState(false);
  const shareLink = "Dangoshank/ongoing";

  const handleCopy = () => {
    navigator.clipboard.writeText(`Wedango.com/${shareLink}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-[500px] rounded-t-3xl px-6 pt-8 pb-10 shadow-2xl">
        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-full bg-[#E8FBF5] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-[#27CBA6]" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
          Dango Created Successfully!
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Your dango has been created and is now live
          <br />
          for participants.
        </p>

        {/* Summary Card */}
        <div className="bg-gray-50 rounded-2xl divide-y divide-gray-200 mb-4">
          <div className="flex justify-between items-center px-4 py-3">
            <span className="text-sm text-gray-500">Number of Slot</span>
            <span className="text-sm font-semibold text-gray-900">
              {numberOfSlots}
            </span>
          </div>
          <div className="flex justify-between items-center px-4 py-3">
            <span className="text-sm text-gray-500">Slot Prize</span>
            <span className="text-sm font-semibold text-gray-900">
              ₦{parseFloat(slotPrize).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center px-4 py-3">
            <span className="text-sm text-gray-500">Total Prize</span>
            <span className="text-sm font-semibold text-gray-900">
              ₦{totalPrize}
            </span>
          </div>
          <div className="flex justify-between items-center px-4 py-3">
            <span className="text-sm text-gray-500">Due Date</span>
            <span className="text-sm font-semibold text-gray-900">
              {dueDate}
            </span>
          </div>
        </div>

        {/* Share Link */}
        <div className="flex items-center rounded-2xl border border-gray-200 overflow-hidden mb-5">
          <span className="px-4 py-3 text-sm text-gray-400 bg-white shrink-0">
            Wedango.com
          </span>
          <div className="w-px self-stretch bg-gray-200" />
          <span className="flex-1 px-4 py-3 text-sm text-gray-700 bg-white truncate">
            {shareLink}
          </span>
          <button
            onClick={handleCopy}
            className="px-4 py-3 bg-white text-gray-500 hover:text-[#27CBA6] transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#27CBA6]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* CTA */}
        <button
          onClick={onViewDango}
          className="w-full py-4 rounded-2xl border border-gray-200 text-gray-900 font-semibold text-base hover:bg-gray-50 transition-colors"
        >
          View Dango
        </button>
      </div>
    </div>
  );
}
