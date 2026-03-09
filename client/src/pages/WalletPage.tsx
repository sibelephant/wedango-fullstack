import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Plus, Minus, ChevronRight, ArrowUpRight, ArrowDownLeft, Ticket, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface Transaction {
  _id: string;
  type: "deposit" | "withdrawal" | "ticket_purchase" | "prize_win";
  amount: number;
  status: "pending" | "completed" | "failed";
  createdAt: string;
}

export default function WalletPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        
        const res = await fetch("http://localhost:5000/api/users/transactions", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          setTransactions(data);
        }
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
      case "prize_win":
        return <ArrowDownLeft className="w-5 h-5 text-green-500" />;
      case "withdrawal":
        return <ArrowUpRight className="w-5 h-5 text-red-500" />;
      case "ticket_purchase":
        return <Ticket className="w-5 h-5 text-blue-500" />;
      default:
        return <ArrowRight className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatTransactionType = (type: string) => {
    return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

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

      {/* Wallet Card */}
      <div className="bg-[#29C49F] rounded-2xl p-6 text-white mb-6 shadow-lg relative overflow-hidden">
         <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-black/10 blur-xl pointer-events-none"></div>
         
        <p className="text-sm font-medium tracking-wide mb-1 uppercase text-white/80">Wallet Balance</p>
        <h1 className="text-4xl font-bold mb-8 tracking-tight">₦{(user?.balance || 0).toLocaleString()}</h1>
        
        <div className="grid grid-cols-2 gap-4 relative z-10">
          <button 
            onClick={() => navigate("/wallet/checkout")}
            className="bg-white text-[#1E9576] py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Add money
          </button>
          
          <button 
            onClick={() => navigate("/wallet/withdraw")}
            className="bg-[#0E1011] text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#1a1c1e] transition-colors shadow-sm"
          >
            <Minus className="w-5 h-5" />
            Withdraw
          </button>
        </div>
      </div>

      {/* Create PIN */}
      <div className="flex justify-center mb-8">
        <button className="flex items-center gap-1 text-[#29C49F] font-semibold hover:text-teal-600 transition-colors">
          Create Transaction PIN
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Recent Activities */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">Recent Activities</h3>
        
        {loading ? (
          <div className="py-8 text-center text-gray-400">Loading activities...</div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-32 h-32 mb-4 relative">
               <div className="absolute inset-0 bg-[#E6F7F4] rounded-full opacity-50 blur-xl"></div>
               <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 mx-auto">
                 <path d="M40 50 L35 60 C35 80 45 95 60 95 C75 95 85 80 85 60 L80 50 Z" fill="#E6F7F4" stroke="#29C49F" strokeWidth="2" strokeLinejoin="round"/>
                 <path d="M38 52 L60 42 L82 52 L60 62 Z" fill="none" stroke="#29C49F" strokeWidth="2" strokeLinejoin="round"/>
                 <path d="M35 60 L60 70 L85 60" fill="none" stroke="#29C49F" strokeWidth="2" strokeLinejoin="round"/>
                 <path d="M25 65 L28 65 M26.5 63.5 L26.5 66.5" stroke="#29C49F" strokeWidth="1.5" strokeLinecap="round"/>
                 <path d="M92 60 L95 60 M93.5 58.5 L93.5 61.5" stroke="#29C49F" strokeWidth="1.5" strokeLinecap="round"/>
                 <path d="M85 40 L87 40 M86 39 L86 41" stroke="#29C49F" strokeWidth="1.5" strokeLinecap="round"/>
               </svg>
            </div>
            <p className="text-gray-500 font-medium max-w-[200px]">
              You have not performed any transaction yet
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx._id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${tx.type === 'deposit' || tx.type === 'prize_win' ? 'bg-green-50' : 'bg-red-50'}`}>
                    {getTransactionIcon(tx.type)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{formatTransactionType(tx.type)}</p>
                    <p className="text-sm text-gray-500">{new Date(tx.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${tx.type === 'deposit' || tx.type === 'prize_win' ? 'text-green-600' : 'text-gray-900'}`}>
                    {tx.type === 'deposit' || tx.type === 'prize_win' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
