import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import GameDetailPage from "./pages/GameDetailPage";
import YourGamesPage from "./pages/YourGamesPage";
import GameDetailsPage from "./pages/GameDetailsPage";
import CreatePage from "./pages/CreatePage";
import WinnerPage from "./pages/WinnerPage";
import ProfilePage from "./pages/ProfilePage";
import WalletPage from "./pages/WalletPage";
import WithdrawPage from "./pages/WithdrawPage";
import CheckoutPage from "./pages/CheckoutPage";
import JoinDangoPage from "./pages/JoinDangoPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/game/:id"
          element={
            <ProtectedRoute>
              <GameDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/your-games"
          element={
            <ProtectedRoute>
              <YourGamesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/your-games/:id"
          element={
            <ProtectedRoute>
              <GameDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/your-games/:id/winner"
          element={
            <ProtectedRoute>
              <WinnerPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <CreatePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wallet"
          element={
            <ProtectedRoute>
              <WalletPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wallet/withdraw"
          element={
            <ProtectedRoute>
              <WithdrawPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wallet/checkout"
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/join"
          element={
            <ProtectedRoute>
              <JoinDangoPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/join/:code"
          element={
            <ProtectedRoute>
              <JoinDangoPage />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}
