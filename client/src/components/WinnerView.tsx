import { useState, useRef } from "react";
import {
  ChevronLeft,
  Trophy,
  Calendar,
  Upload,
  X,
  AlertCircle,
  Info,
  Users,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

interface WinnerViewProps {
  onBack: () => void;
}

const participants = [
  {
    id: 1,
    name: "Temitope Salami",
    isYou: true,
    isWinner: true,
    date: "Oct 28, 09:53PM",
    pick: 80,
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
    name: "Temilade Ben",
    isYou: false,
    isWinner: false,
    date: "Oct 28, 09:53PM",
    pick: 88,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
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

export default function WinnerView({ onBack }: WinnerViewProps) {
  const [activeTab, setActiveTab] = useState<"participants" | "chat">(
    "participants",
  );
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [videoSubmitted, setVideoSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const prizeAmount = "₦100,000";

  const handleFile = (file: File) => {
    const validTypes = ["video/mp4", "video/quicktime", "video/x-msvideo"];
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (!validTypes.includes(file.type) || file.size > maxSize) {
      setUploadError(true);
      setUploadedFile(null);
      return;
    }
    setUploadError(false);
    setUploadedFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleWithdraw = () => {
    if (!uploadedFile) return;
    setVideoSubmitted(true);
  };

  return (
    <div className="px-4 pb-12 max-w-4xl mx-auto">
      {/* Video Submitted Success Modal */}
      {videoSubmitted && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-125 bg-white rounded-t-3xl px-6 pt-8 pb-10 shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
            {/* Icon */}
            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2
                    className="w-8 h-8 text-green-500"
                    strokeWidth={2}
                  />
                </div>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-center text-xl font-bold text-gray-900 mb-2">
              Video Uploaded Successfully!
            </h2>
            <p className="text-center text-sm text-gray-500 mb-6">
              Thank you for sharing your winning moment with us
            </p>

            {/* Verification info box */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-bold text-amber-800 mb-1">
                  Verification in Progress
                </p>
                <p className="text-xs text-amber-700 leading-relaxed">
                  Your wallet will be credited after our team verifies your
                  video. This usually takes 20-30 minutes. You will receive a
                  notification once the verification is complete.
                </p>
              </div>
            </div>

            {/* Go to Games button */}
            <button
              onClick={onBack}
              className="w-full border border-gray-200 text-gray-900 font-semibold py-4 rounded-2xl hover:bg-gray-50 transition-colors text-sm"
            >
              Go to Games
            </button>
          </div>
        </div>
      )}

      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-sm font-medium mb-6 hover:bg-gray-200 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> BACK
      </button>

      {/* Congratulations Banner */}
      <div
        className="relative overflow-hidden rounded-2xl p-6 text-white mb-6"
        style={{
          background:
            "linear-gradient(180deg, #0BAE89 0%, #066751 60%, #173C31 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 rounded-full border-2 border-white/40 flex items-center justify-center bg-white/10">
              <Trophy className="w-7 h-7 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-1">Congratulations! 🎉</h2>
          <p className="text-white/80 text-sm mb-5">You're a winner!</p>

          {/* Inner card */}
          <div className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-4 text-center">
            <p className="text-white/70 text-xs mb-2">Winning number</p>
            <div className="inline-block bg-[#0F1715] text-white font-bold text-lg px-5 py-1.5 rounded-lg mb-4">
              48
            </div>
            <p className="text-white/70 text-xs mb-1">Prize amount</p>
            <p className="text-4xl font-bold mb-3">{prizeAmount}</p>
            <div className="flex items-center justify-center gap-1.5 text-white/70 text-xs">
              <Calendar className="w-3.5 h-3.5" />
              <span>Draw Date: Oct 24, 2025</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white rounded-2xl px-6 py-4 shadow-sm border border-gray-100 mb-5">
        <div className="flex justify-between text-center mb-3">
          <div>
            <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mb-1">
              Slots Filled
            </div>
            <div className="text-base font-bold text-gray-900">100/100</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mb-1">
              Slots Left
            </div>
            <div className="text-base font-bold text-[#27CBA6]">0</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mb-1">
              Slots Price
            </div>
            <div className="text-base font-bold text-gray-900">N2000</div>
          </div>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-[#27CBA6] w-full rounded-full" />
        </div>
      </div>

      {/* Upload Failed Error Banner */}
      {uploadError && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-red-700">
              Video Upload Failed
            </p>
            <p className="text-xs text-red-500 mt-0.5">
              Your Video Didn't Meet Our Requirements. Please Upload A New Video
              To Claim Your Prize.
            </p>
          </div>
          <button
            onClick={() => setUploadError(false)}
            className="ml-auto text-red-400 hover:text-red-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Upload Section */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-5">
        {/* Title + Tooltip */}
        <div className="flex items-center gap-2 mb-1 relative">
          <h3 className="text-sm font-bold text-gray-900">
            Upload Your Winning Video
          </h3>
          <button
            onClick={() => setShowTooltip(!showTooltip)}
            className="text-gray-400 hover:text-gray-600"
          >
            <Info className="w-4 h-4" />
          </button>

          {showTooltip && (
            <div className="absolute left-0 top-7 z-30 w-64 bg-[#0F1715] text-white text-xs rounded-xl p-3 shadow-xl">
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-sm">Why upload a video?</span>
                <button onClick={() => setShowTooltip(false)}>
                  <X className="w-3.5 h-3.5 text-white/60 hover:text-white" />
                </button>
              </div>
              <p className="text-white/75 leading-relaxed">
                To ensure transparency, we ensure all winners upload a video
                sharing their winning experience. This helps verify the
                authenticity of the win and build trust within our community.
              </p>
            </div>
          )}
        </div>

        <p className="text-xs text-gray-500 mb-4">
          Share Your Excitement! Upload A Video Talking About Your Win To
          Withdraw Your Prize:{" "}
          <span className="text-[#27CBA6] font-semibold">{prizeAmount}</span>
        </p>

        {/* Drop Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl flex flex-col items-center justify-center py-8 px-4 cursor-pointer transition-colors ${
            isDragging
              ? "border-[#27CBA6] bg-[#F0FDF9]"
              : uploadedFile
                ? "border-[#27CBA6] bg-[#F0FDF9]"
                : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/quicktime,video/x-msvideo"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <Upload
            className={`w-6 h-6 mb-2 ${uploadedFile ? "text-[#27CBA6]" : "text-gray-400"}`}
          />
          {uploadedFile ? (
            <div className="text-center">
              <p className="text-sm font-semibold text-[#27CBA6]">
                {uploadedFile.name}
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setUploadedFile(null);
                }}
                className="text-xs text-gray-400 hover:text-red-500 mt-1"
              >
                Remove
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500 text-center">
                Drag And Drop Your Video Here, Or Click To Browse
              </p>
              <p className="text-xs text-gray-400 mt-1">MP4, MOV, AVI (50MB)</p>
            </>
          )}
        </div>
      </div>

      {/* Withdraw Button */}
      <button
        onClick={handleWithdraw}
        disabled={!uploadedFile}
        className={`w-full py-4 rounded-2xl font-bold text-base mb-6 transition-colors ${
          uploadedFile
            ? "bg-[#0F1715] text-white hover:bg-black"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
        }`}
      >
        Withdraw
      </button>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 mb-4">
        <button
          onClick={() => setActiveTab("participants")}
          className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium text-sm transition-colors ${
            activeTab === "participants"
              ? "text-[#27CBA6] border-b-2 border-[#27CBA6]"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <Users className="w-4 h-4" />
          Participants
        </button>
        <button
          onClick={() => setActiveTab("chat")}
          className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium text-sm transition-colors ${
            activeTab === "chat"
              ? "text-[#27CBA6] border-b-2 border-[#27CBA6]"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Chat
        </button>
      </div>

      {/* Participants */}
      {activeTab === "participants" && (
        <div className="space-y-3">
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
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-900 text-sm">
                      {p.name}
                    </span>
                    {p.isWinner && (
                      <span className="bg-[#27CBA6] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        WINNER 🏆
                      </span>
                    )}
                    {p.isYou && (
                      <span className="bg-gray-200 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{p.date}</div>
                </div>
              </div>
              <div
                className={`w-11 h-10 rounded-lg flex items-center justify-center font-bold text-sm border ${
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
      )}

      {/* Chat placeholder */}
      {activeTab === "chat" && (
        <div className="py-12 text-center text-gray-400 text-sm">
          Chat coming soon...
        </div>
      )}
    </div>
  );
}
