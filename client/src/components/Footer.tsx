import { Heart, Coffee } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-gray-400 py-12 px-6 rounded-t-3xl md:rounded-none">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <img src="/Vector-White.png" alt="" />
            <img src="/wedango.png" alt="" />
          </div>
          <p className="text-sm font-normal max-w-xs leading-relaxed text-[#FFFFFF99]">
            Stop predicting, start winning.
            <br />
            Enter a Dango and let luck decide.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="text-white font-normal mb-1">Pages</h4>
            <Link to="/" className="text-sm hover:text-white transition-colors">
              Dango
            </Link>
            <Link
              to="/profile"
              className="text-sm hover:text-white transition-colors"
            >
              Profile
            </Link>
            <Link
              to="/wallet"
              className="text-sm hover:text-white transition-colors"
            >
              Wallet
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-white font-normal mb-1">Legal</h4>
            <a href="#" className="text-sm hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm hover:text-white transition-colors">
              Terms & Condition
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16 pt-8 border-t border-gray-800 flex flex-col justify-between items-center gap-4 text-xs text-gray-500">
        <p>© Wedango LLC</p>
        <div className="flex items-center gap-1">
          <span>Built with</span>
          <Heart className="w-3 h-3 text-green-500 fill-green-500" />
          <span>and</span>
          <Coffee className="w-3 h-3 text-amber-700" />
          <span>
            by <span className="text-gray-300">Hyper Pels</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
