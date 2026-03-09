import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isLoggedIn, user, logout, openLoginModal } = useAuth();

  const go = (path: string) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  const goProtected = (path: string) => {
    setIsMenuOpen(false);
    if (isLoggedIn) {
      navigate(path);
    } else {
      openLoginModal(path);
    }
  };

  const handleLogout = () => {
    setIsMenuOpen(false);
    logout();
    navigate("/");
  };

  return (
    <div className="relative z-50">
      <header className="flex items-center justify-between py-4 px-6 bg-white relative z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <img src="/Vector.png" alt="Logo" />
          <img src="/wedango.png" alt="Wedango" />
        </div>
        <div className="flex items-center gap-4">
          {isLoggedIn && user && (
             <div className="hidden md:flex items-center gap-2 mr-2">
               <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-800 font-bold text-xs uppercase">
                 {user.name.charAt(0)}
               </div>
               <span className="text-sm font-semibold text-gray-700">{user.name.split(" ")[0]}</span>
             </div>
          )}

          {!isLoggedIn ? (
             <button
              onClick={() => openLoginModal()}
              className="text-sm font-semibold bg-gray-100 hover:bg-gray-200 text-gray-900 px-5 py-2 rounded-full transition-colors"
             >
               Login
             </button>
          ) : (
             <button
               onClick={() => setIsMenuOpen(!isMenuOpen)}
               className="text-sm text-[#0E1011] font-medium px-4 py-2 hover:bg-gray-100 rounded-full transition-colors"
             >
               {isMenuOpen ? "Close" : "Menu"}
             </button>
          )}
        </div>
      </header>

      {isMenuOpen && isLoggedIn && (
        <div className="absolute top-15 left-0 right-0 px-4 z-40 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="bg-[#02231B] rounded-3xl p-6 shadow-2xl relative">
            <div className="absolute -top-6 right-6 w-24 h-6 bg-[#02231B] rounded-t-2xl hidden md:block"></div>

            <div className="flex flex-col mb-6 pb-6 border-b border-white/10 text-white">
              <span className="text-xs text-white/60 mb-1">Logged in as</span>
              <span className="font-semibold text-lg">{user?.name}</span>
              <span className="text-sm text-[#29C49F]">Balance: ₦{(user?.balance || 0).toLocaleString()}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => go("/")}
                className="bg-[#073024] text-white py-4 rounded-xl font-medium hover:bg-[#0a4231] transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => goProtected("/wallet")}
                className="bg-[#073024] text-white py-4 rounded-xl font-medium hover:bg-[#0a4231] transition-colors"
              >
                Wallet
              </button>
              <button
                onClick={() => goProtected("/your-games")}
                className="bg-[#073024] text-white py-4 rounded-xl font-medium hover:bg-[#0a4231] transition-colors"
              >
                Ongoing Dango
              </button>
              <button
                onClick={() => goProtected("/profile")}
                className="bg-[#073024] text-white py-4 rounded-xl font-medium hover:bg-[#0a4231] transition-colors"
              >
                Profile
              </button>
            </div>
            
            <button
               onClick={handleLogout}
               className="w-full mt-4 bg-red-500/10 text-red-400 py-3 rounded-xl font-medium hover:bg-red-500/20 transition-colors"
             >
               Log Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
