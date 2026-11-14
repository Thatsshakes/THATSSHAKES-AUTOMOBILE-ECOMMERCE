import Link from "next/link";
import { FiPackage, FiShoppingCart } from "react-icons/fi";
import { formatNaira } from "@/lib/formatPrice";

const STOCK_STYLES = {
  "In stock": "bg-green-100 text-green-700",
  "Low stock": "bg-amber-100 text-amber-700",
  "Out of stock": "bg-red-100 text-red-700",
};

export default function ProductCard({ part, onAdd }) {
  const out = part.stock === "Out of stock";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Image area (swap for a real <Image /> later) */}
      <Link
        href={`/p/${part.partNumber}`}
        className="flex h-44 items-center justify-center bg-gray-100"
        aria-label={`View ${part.name}`}
      >
        <FiPackage className="h-12 w-12 text-gray-300 transition-transform duration-200 group-hover:scale-110" />
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
          {part.brand}
        </p>
        <Link href={`/p/${part.partNumber}`}>
          <h3 className="text-base font-semibold text-gray-900 transition-colors hover:text-orange-500">
            {part.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-500">Part no. {part.partNumber}</p>
        <span
          className={`mt-1 w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${STOCK_STYLES[part.stock]}`}
        >
          {part.stock}
        </span>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xl font-bold text-gray-900">{formatNaira(part.price)}</span>
          <button
            type="button"
            disabled={out}
            onClick={() => onAdd(part)}
            aria-label={`Add ${part.name} to cart`}
            className="cursor-pointer rounded-lg bg-orange-500 p-2.5 text-white transition-colors hover:bg-orange-600 active:bg-black disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            <FiShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
