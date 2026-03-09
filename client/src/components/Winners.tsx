import { Play } from "lucide-react";

export default function Winners() {
  const winners = [
    {
      name: "Sarah",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300",
    },
    {
      name: "Temitope",
      img: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=300&h=300",
    },
    {
      name: "Peter",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300",
    },
  ];

  return (
    <div className="py-8 px-4">
      <div className="flex justify-center mb-6">
        <button className="text-xs font-bold tracking-widest text-teal-900 pb-1 uppercase hover:border-teal-900 transition-colors">
          View All
        </button>
      </div>

      <button className="w-full bg-[#D4F5ED] text-[#02231B] font-semibold py-4 rounded-xl mb-6 shadow-sm hover:bg-teal-100 transition-colors text-sm tracking-wide">
        MEET OUR WINNERS
      </button>

      <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
        {winners.map((winner, idx) => (
          <div
            key={idx}
            className="relative group overflow-hidden rounded-md w-[205.5px] h-[136.5px] cursor-pointer shrink-0 snap-center"
          >
            <img
              src={winner.img}
              alt={winner.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex flex-col justify-end p-2 md:p-4">
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/30 backdrop-blur-sm p-3 rounded-full">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
              </div>
              <span className="text-white text-xs md:text-sm font-medium text-center">
                {winner.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
