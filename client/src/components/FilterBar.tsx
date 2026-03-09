import { ChevronDown, Info } from "lucide-react";

export default function FilterBar() {
  return (
    <div className="px-6 py-6 pb-2">
      <div className="flex items-start gap-2 mb-4 relative">
        {/* Tooltip visible in screenshot */}
        <div className="absolute -top-12 left-10 bg-gray-900 text-white text-xs p-3 rounded-lg shadow-xl z-30 max-w-50 hidden md:block">
          <div className="absolute -bottom-1.5 left-4 w-3 h-3 bg-gray-900 transform rotate-45"></div>
          Click on the dango box to participate in the ongoing Dango
        </div>
        <div className=" flex items-center justify-between gap-15">
          <h2 className="text-2xl font-medium text-[#21493E]">Dango Boxes</h2>
          <div className="flex justify-between">
            <Info className="w-5 h-5 text-[#21493E] mt-1 cursor-help hover:text-gray-600" />
            <span className="text-sm text-[#21493E] mt-1.5 ml-1">
              Click box to participate
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs font-semibold text-gray-500">
        <button className="flex items-center gap-1 hover:text-teal-700">
          TOTAL PRIZE <ChevronDown className="w-3 h-3" />
        </button>
        <button className="flex items-center gap-1 hover:text-teal-700">
          SLOT NO. <ChevronDown className="w-3 h-3" />
        </button>
        <button className="flex items-center gap-1 hover:text-teal-700">
          TOTAL NO. OF SLOTS LEFT <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
