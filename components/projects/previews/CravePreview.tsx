import {
  ArrowUpRight,
  Clock3,
  Heart,
  MapPin,
  Search,
  ShoppingBag,
  Star,
} from "lucide-react";

const restaurants = [
  { name: "The Burger Lab", type: "Burgers · American", time: "20-30 min", rating: "4.8", color: "from-orange-500/30" },
  { name: "Noodle House", type: "Asian · Noodles", time: "25-35 min", rating: "4.7", color: "from-rose-500/30" },
  { name: "Green Kitchen", type: "Healthy · Bowls", time: "15-25 min", rating: "4.9", color: "from-emerald-500/30" },
];

export default function CravePreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#15121A] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="text-base font-black tracking-tight">
          crave<span className="text-[#FF5A36]">.</span>
        </span>
        <div className="flex items-center gap-2 text-[9px] text-slate-400">
          <MapPin size={12} className="text-[#FF5A36]" />
          Delivering to your area
        </div>
        <ShoppingBag size={16} className="text-[#FF5A36]" />
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[9px] tracking-widest text-[#FF8064]">
              DISCOVER SOMETHING DELICIOUS
            </p>
            <h3 className="mt-2 text-xl font-bold">What are you craving?</h3>
          </div>
          <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-[#FF5A36]/10 text-[#FF8064] sm:flex">
            <ShoppingBag size={22} />
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-3">
          <Search size={14} className="text-slate-500" />
          <span className="text-[10px] text-slate-500">
            Search restaurants or dishes...
          </span>
        </div>

        <div className="mt-5 flex gap-2 overflow-hidden">
          {["All", "Burgers", "Pizza", "Asian", "Healthy"].map((category, index) => (
            <span
              key={category}
              className={`whitespace-nowrap rounded-full border px-3 py-2 text-[9px] ${
                index === 0
                  ? "border-[#FF5A36]/40 bg-[#FF5A36]/10 text-[#FF8064]"
                  : "border-white/10 text-slate-400"
              }`}
            >
              {category}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h4 className="text-sm font-semibold">Popular near you</h4>
          <span className="flex items-center gap-1 text-[9px] text-[#FF8064]">
            Explore <ArrowUpRight size={11} />
          </span>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.name}
              className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]"
            >
              <div
                className={`relative flex h-20 items-center justify-center bg-gradient-to-br ${restaurant.color} to-[#201A25]`}
              >
                <ShoppingBag size={24} className="text-white/70" />
                <Heart size={13} className="absolute right-2 top-2 text-white/70" />
              </div>
              <div className="p-3">
                <p className="text-[10px] font-semibold">{restaurant.name}</p>
                <p className="mt-1 text-[8px] text-slate-500">{restaurant.type}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[8px] text-amber-300">
                    <Star size={10} /> {restaurant.rating}
                  </span>
                  <span className="flex items-center gap-1 text-[8px] text-slate-400">
                    <Clock3 size={10} /> {restaurant.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}