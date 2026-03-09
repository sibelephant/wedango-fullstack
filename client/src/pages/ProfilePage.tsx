import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Edit2,
  User,
  Mail,
  Calendar,
  Shield,
  Lock,
  HelpCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="px-4 pb-12 pt-2 max-w-2xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-600 text-sm mb-6 hover:text-gray-900 transition-colors bg-gray-100 px-4 py-2 rounded-full font-medium"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>BACK</span>
      </button>

      {/* Header Card */}
      <div className="bg-[#29C49F] rounded-2xl p-6 flex items-center justify-between text-white mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-2 border-white/20 bg-teal-100 flex items-center justify-center overflow-hidden">
            <span className="text-2xl font-bold text-teal-800 uppercase">
              {user?.name?.charAt(0) || "U"}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-1">{user?.name || "User"}</h2>
            <p className="text-white/90 text-xs font-medium">
              Member
            </p>
          </div>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium hover:bg-white/10 px-3 py-2 rounded-lg transition-colors">
          <Edit2 className="w-4 h-4" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Personal Information */}
      <div className="bg-[#F8F9FA] rounded-2xl p-6 mb-4">
        <h3 className="text-base font-semibold text-gray-900 mb-6">
          Personal Information
        </h3>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-700">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Full Name
              </p>
              <p className="text-sm font-semibold text-gray-900">
                {user?.name || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-700">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Email Address
              </p>
              <p className="text-sm font-semibold text-gray-900">
                {user?.email || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-700">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-0.5">
                Role Context
              </p>
              <p className="text-sm font-semibold text-gray-900 capitalize">
                {user?.role || "user"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Handles */}
      <div className="bg-[#F8F9FA] rounded-2xl p-6 mb-4">
        <h3 className="text-base font-semibold text-gray-900 mb-6">
          Social Media Handles
        </h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#E1F0FF] text-[#1DA1F2]">
                <span className="font-bold text-lg">X</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-0.5">
                  X (Formerly Twitter)
                </p>
                <p className="text-sm font-semibold text-gray-900">Not Linked</p>
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-900 hover:text-teal-600 transition-colors">
              <Edit2 className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#FFE5E5] text-[#E1306C]">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg"
                  alt="Instagram"
                  className="w-5 h-5"
                />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-0.5">
                  Instagram
                </p>
                <p className="text-sm font-semibold text-gray-900">Not Linked</p>
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-900 hover:text-teal-600 transition-colors">
              <Edit2 className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#E5EFFF] text-[#1877F2]">
                <span className="font-bold text-lg">f</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-0.5">
                  Facebook
                </p>
                <p className="text-sm font-semibold text-gray-900">Not Linked</p>
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-900 hover:text-teal-600 transition-colors">
              <Edit2 className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-[#F8F9FA] rounded-2xl p-6 mb-4">
        <h3 className="text-base font-semibold text-gray-900 mb-6">
          Account Settings
        </h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 cursor-pointer">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-700">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-0.5">
                  Account Verification
                </p>
                <p className="text-xs text-gray-500 font-medium">
                  Verify Your Identity For Withdrawal
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-gray-400">Unverified</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 cursor-pointer">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-700">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-0.5">
                  Security & Privacy
                </p>
                <p className="text-xs text-gray-500 font-medium">
                  Change Your Password And Privacy
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 cursor-pointer">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-700">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-0.5">
                  Support
                </p>
                <p className="text-xs text-gray-500 font-medium">
                  Get Help Or Contact Support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
