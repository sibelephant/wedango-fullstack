import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronDown } from "lucide-react";

export default function WithdrawPage() {
  const navigate = useNavigate();

  return (
    <div className="px-4 pb-12 pt-2 max-w-2xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-600 text-sm mb-6 hover:text-gray-900 transition-colors bg-gray-100 px-4 py-2 rounded-full font-medium w-fit"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>BACK</span>
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Withdraw</h1>

      <form className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
            AMOUNT
          </label>
          <input
            type="text"
            placeholder="Enter amount"
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#29C49F]/20 focus:border-[#29C49F] transition-all bg-white font-medium"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
            BANK
          </label>
          <div className="relative">
            <select
              className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-[#29C49F]/20 focus:border-[#29C49F] transition-all bg-white font-medium pr-10"
              defaultValue=""
            >
              <option value="" disabled>
                Select bank
              </option>
              <option value="gtb">GTB</option>
              <option value="zenith">Zenith</option>
              <option value="access">Access</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-600">
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
            ACCOUNT NUMBER
          </label>
          <input
            type="text"
            placeholder="Enter"
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#29C49F]/20 focus:border-[#29C49F] transition-all bg-white font-medium"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
            ACCOUNT NAME
          </label>
          <input
            type="text"
            placeholder="Account name"
            disabled
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-gray-500 bg-gray-50/50 placeholder-gray-500 focus:outline-none transition-all font-medium"
          />
        </div>

        <button
          type="button"
          className="w-full bg-[#0E1011] text-white py-4 rounded-xl font-bold mt-4 hover:bg-[#1a1c1e] transition-colors"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
