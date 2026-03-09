import { useNavigate } from "react-router-dom";
import { ChevronLeft, Info, Copy } from "lucide-react";

export default function CheckoutPage() {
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

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

      <p className="text-center text-sm text-gray-700 font-medium mb-8">
        Account number expires in{" "}
        <span className="text-[#29C49F] font-bold underline decoration-dotted decoration-[#29C49F] underline-offset-4">
          30 Mins
        </span>
      </p>

      {/* Account Info Card */}
      <div className="border border-gray-100 rounded-2xl p-6 mb-6 mt-4 shadow-sm bg-white">
        <div className="flex flex-col items-center justify-center mb-8 text-center pt-2">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#29C49F] mb-3"
          >
            <path
              d="M3 21H21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 10H21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 6L12 3L19 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 10V21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 10V21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 14V17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 14V17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 14V17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-sm text-gray-500 font-medium mb-2">
            Amount to send
          </p>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            ₦12,000
          </h2>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-center bg-transparent">
            <span className="text-sm font-medium text-gray-500">Bank Name</span>
            <span className="text-sm font-bold text-gray-900">Swerve</span>
          </div>

          <div className="flex justify-between items-center bg-transparent">
            <span className="text-sm font-medium text-gray-500">
              Account Name
            </span>
            <span className="text-sm font-bold text-gray-900">WEDANGO</span>
          </div>

          <div className="flex justify-between items-center bg-transparent">
            <span className="text-sm font-medium text-gray-500">
              Account Number
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-900">
                1234567890
              </span>
              <button className="text-[#29C49F] hover:text-teal-600 transition-colors">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Warning */}
      <div className="bg-[#FFF8F3] border border-[#FFE7D9] rounded-xl p-4 flex gap-3 mb-6 items-start">
        <Info className="w-5 h-5 text-[#FF8A4C] shrink-0 mt-0.5" />
        <p className="text-sm text-gray-600 leading-relaxed font-medium">
          Make a bank transfer into the account above. If you transfer the exact
          amount or more, it will be credited to your wallet automatically
        </p>
      </div>

      <button className="w-full bg-[#0E1011] text-white py-4 rounded-xl font-bold hover:bg-[#1a1c1e] transition-colors">
        Yes, I have Paid!
      </button>
    </div>
  );
}
