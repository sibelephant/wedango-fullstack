import { AlertTriangle } from "lucide-react";

interface InsufficientBalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTopUp: () => void;
  requiredAmount?: string;
}

export default function InsufficientBalanceModal({
  isOpen,
  onClose,
  onTopUp,
  requiredAmount = "₦10,000",
}: InsufficientBalanceModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-sm p-8 text-center shadow-xl animate-in fade-in zoom-in duration-200">
        <div className="mx-auto w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
            <AlertTriangle
              className="w-5 h-5 text-orange-500"
              strokeWidth={2.5}
            />
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-3">
          Insufficient Balance
        </h2>

        <p className="text-gray-600 text-sm mb-8 leading-relaxed">
          You don't have sufficient balance to buy a slot. Please
          <br />
          deposit up to {requiredAmount} to Dango
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 bg-white border border-gray-200 text-gray-900 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onTopUp}
            className="flex-1 py-3.5 bg-[#27CBA6] text-white rounded-xl font-medium hover:bg-[#22b392] transition-colors"
          >
            Top up Wallet
          </button>
        </div>
      </div>
    </div>
  );
}
