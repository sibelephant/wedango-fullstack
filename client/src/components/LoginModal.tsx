import { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export default function LoginModal({
  isOpen,
  onClose,
  onLogin,
}: LoginModalProps) {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { loginState } = useAuth();

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to login");

      loginState(data, data.token);
      onLogin();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to register");

      loginState(data, data.token);
      onLogin();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetState = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setError(null);
  };

  const switchTab = (newTab: "login" | "signup") => {
    setTab(newTab);
    resetState();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-xl relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <img src="/Vector.png" alt="Wedango Logo" className="w-6 h-6" />
            <img src="/wedango.png" alt="Wedango Text" className="h-4" />
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <button
            onClick={() => switchTab("login")}
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
              tab === "login"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => switchTab("signup")}
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
              tab === "signup"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-500 text-center bg-red-50 p-2 rounded-lg">
            {error}
          </div>
        )}

        {/* Login Form */}
        {tab === "login" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="relative border border-gray-200 rounded-xl px-4 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
              <label className="block text-[10px] font-bold tracking-wider text-gray-900 uppercase mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 text-sm"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative border border-gray-200 rounded-xl px-4 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
              <label className="block text-[10px] font-bold tracking-wider text-gray-900 uppercase mb-1">
                Password
              </label>
              <div className="flex items-center gap-2">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="flex-1 bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 text-sm"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center pt-1">
              <span className="text-sm text-gray-500">
                No account?{" "}
                <button
                  type="button"
                  onClick={() => switchTab("signup")}
                  className="text-[#27CBA6] font-semibold hover:underline"
                >
                  Sign up
                </button>
              </span>
              <a
                href="#"
                className="text-sm font-medium text-[#27CBA6] hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-[#0F1715] text-white font-bold py-4 rounded-xl mt-2 hover:bg-black transition-colors ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        )}

        {/* Signup Form */}
        {tab === "signup" && (
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <div className="relative border border-gray-200 rounded-xl px-4 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
              <label className="block text-[10px] font-bold tracking-wider text-gray-900 uppercase mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 text-sm"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="relative border border-gray-200 rounded-xl px-4 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
              <label className="block text-[10px] font-bold tracking-wider text-gray-900 uppercase mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 text-sm"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative border border-gray-200 rounded-xl px-4 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
              <label className="block text-[10px] font-bold tracking-wider text-gray-900 uppercase mb-1">
                Password
              </label>
              <div className="flex items-center gap-2">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  className="flex-1 bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 text-sm"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="relative border border-gray-200 rounded-xl px-4 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
              <label className="block text-[10px] font-bold tracking-wider text-gray-900 uppercase mb-1">
                Confirm Password
              </label>
              <div className="flex items-center gap-2">
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Repeat your password"
                  className="flex-1 bg-transparent focus:outline-none text-gray-900 placeholder:text-gray-400 text-sm"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showConfirm ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-500 pt-1">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => switchTab("login")}
                className="text-[#27CBA6] font-semibold hover:underline"
              >
                Login
              </button>
            </p>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-[#27CBA6] text-white font-bold py-4 rounded-xl mt-2 hover:bg-[#22b392] transition-colors ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
