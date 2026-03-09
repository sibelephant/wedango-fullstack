import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    question: "What is Wedango?",
    answer: "Wedango is a fair and verifiable lottery platform.",
  },
  {
    question: "How do I join a game?",
    answer: "Simply select a Dango box and purchase a slot.",
  },
  {
    question: "Do I need to register before playing?",
    answer: "Yes, registration ensures your winnings are secure.",
  },
  {
    question: "Can I cancel my participation in a game after joining?",
    answer: "Cancellation policies vary by game type.",
  },
  {
    question: "How do I withdraw my winnings?",
    answer: "Withdrawals can be made directly to your wallet.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="px-4 py-8 bg-teal-50/30 rounded-t-3xl mt-8 font-figtree">
      {/* FAQ Header isn't explicitly visible as a huge title in screenshot 4, but let's add context if needed. 
           Actually, the screenshot implies these are just accordion items. */}
      <h2 className="text-[16px] font-normal text-center mb-6 text-teal-900 bg-[#D4F5ED] rounded-2xl p-2.5">
        FAQ
      </h2>
      <div className="space-y-3">
        {faqData.map((item, idx) => (
          <div
            key={idx}
            className="bg-teal-50 rounded-xl overflow-hidden shadow-sm"
          >
            <button
              className="w-full px-6 py-4 text-left flex justify-between items-center text-sm font-medium text-gray-800 hover:bg-teal-100/50 transition-colors"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              {item.question}
              {openIndex === idx ? (
                <Minus className="w-4 h-4 text-teal-700" />
              ) : (
                <Plus className="w-4 h-4 text-teal-700" />
              )}
            </button>
            {openIndex === idx && (
              <div className="px-6 pb-4 pt-0 text-gray-600 text-sm animate-in slide-in-from-top-2">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
