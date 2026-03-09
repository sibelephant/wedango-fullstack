import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Tabs() {
  const { isLoggedIn, openLoginModal } = useAuth();

  const activeClass = "text-[#29C49F] border-b-2 border-[#29C49F]";
  const inactiveClass = "text-gray-900 hover:text-teal-700";
  const disabledClass = "text-gray-400 hover:text-teal-700";

  return (
    <div className="bg-gray-50/50 py-2 border-b border-gray-100 sticky top-0 z-20 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 max-w-4xl mx-auto md:mx-0">
        <nav className="flex items-center space-x-6 w-full">
          {isLoggedIn ? (
            <div className="flex items-center justify-between w-full">
              <NavLink
                to="/wallet"
                className="bg-[#E6F7F4] text-[#0BAE89] text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-md hover:bg-[#d1f0ea] transition-colors"
              >
                WALLET BALANCE: ₦5,000
              </NavLink>
              <div className="flex items-center space-x-6">
                <NavLink
                  to="/your-games"
                  className={({ isActive }) =>
                    `text-xs font-bold tracking-wider transition-colors pb-1 ${isActive ? activeClass : inactiveClass}`
                  }
                >
                  YOUR GAMES
                </NavLink>
                <NavLink
                  to="/create"
                  className={({ isActive }) =>
                    `text-xs font-bold tracking-wider transition-colors pb-1 ${isActive ? activeClass : inactiveClass}`
                  }
                >
                  CREATE
                </NavLink>
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => openLoginModal()}
                className="text-xs font-bold tracking-wider text-teal-900 border-b-2 border-teal-900 pb-1"
              >
                LOGIN/SIGNUP
              </button>
              <button
                onClick={() => openLoginModal("/your-games")}
                className={`text-xs font-bold tracking-wider transition-colors pb-1 ${disabledClass}`}
              >
                YOUR GAMES
              </button>
              <button
                onClick={() => openLoginModal("/create")}
                className={`text-xs font-bold tracking-wider transition-colors pb-1 ${disabledClass}`}
              >
                CREATE
              </button>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}
