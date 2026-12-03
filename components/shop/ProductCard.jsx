import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import { formatNaira } from "@/lib/formatPrice";

const STOCK_STYLES = {
  "In stock": "bg-green-100 text-green-700",
  "Low stock": "bg-amber-100 text-amber-700",
  "Out of stock": "bg-red-100 text-red-700",
};

export default function ProductCard({ part, onAdd }) {
  const out = part.stock === "Out of stock";

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow relative">
      {/* Stock Badge (top-left, to be aligned like FeaturedParts badge to ensure swiftness) */}
      {part.stock && (
        <span
          className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded z-10 ${STOCK_STYLES[part.stock]}`}
        >
          {part.stock}
        </span>
      )}

      {/* Image Container with Hover Zoom & Link */}
      <Link
        href={`/p/${part.partNumber}`}
        aria-label={`View ${part.name}`}
        className="bg-gray-10 h-72 flex items-center justify-center p-2 overflow-hidden relative"
      >
        <img
          src={part.image}
          alt={part.name}
          className="w-full h-auto max-h-full object-contain transition-transform duration-300 ease-out hover:scale-110 group-hover:scale-105 transform"
          onError={(e) => (e.target.style.display = "none")}
        />
      </Link>

      {/* My Product Card Content */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-semibold uppercase text-gray-400 tracking-wider">
          {part.brand}
        </p>

        <Link href={`/p/${part.partNumber}`}>
          <h3 className="font-semibold text-sm text-gray-900 mt-1 leading-tight line-clamp-2 transition-colors">
            {part.name}
          </h3>
        </Link>

        <p className="text-xs text-gray-400 mt-0.5">Part no. {part.partNumber}</p>

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <p className="font-bold text-lg text-gray-900">{formatNaira(part.price)}</p>
            {part.oldPrice && (
              <p className="text-sm text-gray-400 line-through">{formatNaira(part.oldPrice)}</p>
            )}
          </div>

          <button
            type="button"
            disabled={out}
            onClick={() => onAdd(part)}
            aria-label={`Add ${part.name} to cart`}
            className="mt-3 w-full cursor-pointer bg-orange-500 hover:bg-orange-600 active:bg-black disabled:cursor-not-allowed disabled:bg-gray-300 text-white text-sm font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <FiShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
