import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Tabs from "../components/Tabs";
import Winners from "../components/Winners";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import LoginModal from "../components/LoginModal";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const {
    isLoggedIn,
    setIsLoggedIn,
    isLoginModalOpen,
    openLoginModal,
    closeLoginModal,
    consumePendingRedirect,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  return (
    <div className="mobile-container bg-white text-gray-900 font-sans selection:bg-teal-100">
      <Header />

      <main>
        {isHomePage && (
          <Hero isLoggedIn={isLoggedIn} onJoinClick={openLoginModal} />
        )}

        <div className="mt-8 mb-4">
          <Tabs />
        </div>

        <section className="max-w-4xl mx-auto">
          <Outlet />
        </section>

        {isHomePage && (
          <section className="bg-gray-50/50">
            <div className="max-w-4xl mx-auto">
              <Winners />
              <FAQ />
            </div>
          </section>
        )}
      </main>

      <Footer />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={closeLoginModal}
        onLogin={() => {
          setIsLoggedIn(true);
          closeLoginModal();
          const pending = consumePendingRedirect();
          if (pending) navigate(pending);
        }}
      />
    </div>
  );
}
