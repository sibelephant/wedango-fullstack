import { Check } from "lucide-react";

interface DangoPlacedModalProps {
  isOpen: boolean;
  onGoToGames: () => void;
}

export default function DangoPlacedModal({
  isOpen,
  onGoToGames,
}: DangoPlacedModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-sm p-8 text-center shadow-xl animate-in fade-in zoom-in duration-200">
        <div className="mx-auto w-16 h-16 bg-[#E8F9F4] rounded-full flex items-center justify-center mb-6">
          <div className="w-10 h-10 bg-[#D4F5ED] rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-[#27CBA6]" strokeWidth={3} />
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-3">Dango Placed</h2>

        <p className="text-gray-600 text-sm mb-8 leading-relaxed">
          You slot have been successfully booked.
          <br />
          You can track dango in{" "}
          <button
            onClick={onGoToGames}
            className="text-[#27CBA6] font-medium hover:underline"
          >
            Your Games
          </button>
        </p>

        <button
          onClick={onGoToGames}
          className="w-full py-3.5 bg-white border border-gray-200 text-gray-900 rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          Go to Games
        </button>
      </div>
    </div>
  );
}
