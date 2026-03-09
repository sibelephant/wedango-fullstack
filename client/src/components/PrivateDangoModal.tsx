import { useState } from "react";
import { Copy, Check, Share2, ArrowRight } from "lucide-react";

interface PrivateDangoModalProps {
  inviteCode: string;
  shareUrl: string;
  onViewMyDangos: () => void;
}

export default function PrivateDangoModal({
  inviteCode,
  shareUrl,
  onViewMyDangos,
}: PrivateDangoModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Join my Private Dango!",
        text: `Use code ${inviteCode} to join my private Wedango lottery!`,
        url: shareUrl,
      });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end justify-center z-50">
      <div className="bg-white rounded-t-3xl w-full max-w-lg p-8 pb-10 animate-slide-up">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-[#29C49F]/10 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-[#29C49F] flex items-center justify-center">
              <Check className="w-6 h-6 text-white stroke-[3]" />
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Private Dango Created! 🎉
        </h2>
        <p className="text-gray-500 text-center text-sm mb-8">
          Share this invite code with friends so they can join your Dango
        </p>

        {/* Invite Code Box */}
        <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-6 mb-4 text-center">
          <p className="text-xs uppercase font-semibold text-gray-400 tracking-widest mb-2">
            Invite Code
          </p>
          <p className="text-4xl font-black tracking-widest text-gray-900 font-mono">
            {inviteCode}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={handleCopy}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all ${
              copied
                ? "bg-[#29C49F] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied!" : "Copy Code"}
          </button>
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-all"
          >
            <Share2 className="w-4 h-4" />
            Share Link
          </button>
        </div>

        <button
          onClick={onViewMyDangos}
          className="w-full flex items-center justify-center gap-2 py-4 bg-black text-white rounded-2xl font-semibold hover:bg-gray-900 transition-colors"
        >
          View My Dangos
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
