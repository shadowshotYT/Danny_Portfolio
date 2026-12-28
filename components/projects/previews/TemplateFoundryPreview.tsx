import {
  ArrowUpRight,
  Download,
  FileSpreadsheet,
  FileText,
  LayoutGrid,
  Search,
  ShoppingBag,
} from "lucide-react";

const products = [
  { name: "Ultimate Invoice Pack", category: "BUSINESS", price: "£19", icon: FileSpreadsheet },
  { name: "Business Planner", category: "PRODUCTIVITY", price: "£12", icon: LayoutGrid },
  { name: "Proposal Template", category: "DOCUMENTS", price: "£9", icon: FileText },
];

export default function TemplateFoundryPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-amber-400/15 bg-[#100F0D] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div>
          <p className="font-serif text-sm font-bold tracking-wide text-amber-100">
            TEMPLATE FOUNDRY
          </p>
          <p className="font-mono text-[7px] tracking-[0.25em] text-amber-500/70">
            DIGITAL RESOURCES
          </p>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <Search size={14} />
          <ShoppingBag size={15} />
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="relative overflow-hidden border border-amber-400/15 bg-gradient-to-br from-[#292016] via-[#17130F] to-[#100F0D] p-5 sm:p-7">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-amber-400/10" />
          <div className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full border border-amber-400/10" />

          <p className="font-mono text-[8px] tracking-[0.3em] text-amber-400">
            THE DIGITAL COLLECTION
          </p>
          <h3 className="mt-3 max-w-sm font-serif text-2xl leading-tight text-amber-50 sm:text-3xl">
            Better tools.
            <br />
            Better business.
          </h3>
          <p className="mt-3 max-w-xs text-[10px] leading-5 text-slate-400">
            Premium templates and practical resources designed to make work
            simpler.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 border border-amber-400/30 px-3 py-2 font-mono text-[8px] tracking-widest text-amber-300">
            EXPLORE COLLECTION <ArrowUpRight size={11} />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="font-mono text-[8px] tracking-widest text-amber-500">
              CURATED RESOURCES
            </p>
            <h4 className="mt-1 text-sm font-semibold">Featured products</h4>
          </div>
          <span className="text-[9px] text-slate-500">VIEW ALL ↗</span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {products.map((product) => {
            const Icon = product.icon;

            return (
              <div
                key={product.name}
                className="border border-white/10 bg-white/[0.025] p-3"
              >
                <div className="flex h-20 items-center justify-center border border-amber-400/10 bg-gradient-to-br from-amber-400/10 to-transparent">
                  <Icon size={26} className="text-amber-300/80" />
                </div>
                <p className="mt-3 font-mono text-[7px] tracking-widest text-amber-500/80">
                  {product.category}
                </p>
                <p className="mt-1 min-h-8 text-[10px] font-semibold leading-4">
                  {product.name}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs font-semibold text-amber-200">
                    {product.price}
                  </span>
                  <Download size={12} className="text-slate-500" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}