interface HeroProps {
  isLoggedIn: boolean;
  onJoinClick?: () => void;
}

export default function Hero({ isLoggedIn, onJoinClick }: HeroProps) {
  return (
    <div
      className="relative mx-4 mt-2 rounded-3xl p-8 text-white overflow-hidden shadow-lg min-h-100 flex flex-col justify-center"
      style={{
        background:
          "linear-gradient(180deg, #0BAE89 0%, #066751 51.13%, #173C31 100%)",
      }}
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 p-12 opacity-10">
        <div className="w-64 h-64 rounded-full bg-white blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-lg">
        <div className="flex flex-row justify-between gap-0">
          <div>
            <h1 className="text-[38px] font-bold leading-tight mb-4">
              Play. Win.
              <br />
              Celebrate.
            </h1>
          </div>

          <div className=" ">
            <img src="/coins.png" alt="" />
          </div>
        </div>

        <p className="text-lg text-teal-50 mb-8 max-w-md font- leading-relaxed">
          Join or Create a Dango in seconds. We guarantee a fair, verifiable,
          and 100% random winner every time. Your next win is one random draw
          away.
        </p>

        {!isLoggedIn && (
          <button
            onClick={onJoinClick}
            className="bg-white text-[#0E1011] px-8 py-3 rounded-xl font-bold shadow-md hover:bg-gray-50 transition-colors transform hover:scale-105 active:scale-95"
          >
            Join Now
          </button>
        )}
      </div>
    </div>
  );
}
