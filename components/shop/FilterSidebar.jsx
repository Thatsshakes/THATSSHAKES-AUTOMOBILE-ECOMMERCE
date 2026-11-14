import { FiChevronDown } from "react-icons/fi";
import { formatNaira } from "@/lib/formatPrice";

export default function FilterSidebar({
  vehicles,
  vehicle,
  onVehicle,
  brands,
  selectedBrands,
  onToggleBrand,
  maxPrice,
  priceMax,
  onPrice,
  inStockOnly,
  onInStock,
  onClear,
}) {
  return (
    <aside aria-label="Filters" className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5">
      {/* My vehicle */}
      <div>
        <label htmlFor="vehicle" className="mb-2 block text-sm font-semibold text-gray-900">
          My vehicle
        </label>
        <div className="relative">
          <select
            id="vehicle"
            value={vehicle}
            onChange={(e) => onVehicle(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-lg bg-gray-100 px-3 py-2.5 pr-9 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-200"
          >
            {vehicles.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
        </div>
      </div>

      {/* Brand */}
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-gray-900">Brand</legend>
        <div className="space-y-2">
          {brands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={() => onToggleBrand(b)}
                className="h-4 w-4 cursor-pointer accent-orange-500"
              />
              {b}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Price */}
      <div>
        <label htmlFor="price" className="mb-2 block text-sm font-semibold text-gray-900">
          Price
        </label>
        <input
          id="price"
          type="range"
          min={0}
          max={priceMax}
          step={1000}
          value={maxPrice}
          onChange={(e) => onPrice(Number(e.target.value))}
          className="w-full cursor-pointer accent-orange-500"
        />
        <p className="mt-1 text-xs font-medium text-gray-500">Up to {formatNaira(maxPrice)}</p>
      </div>

      {/* In stock only */}
      <div className="flex items-center justify-between">
        <span id="stock-label" className="text-sm font-medium text-gray-800">In stock only</span>
        <button
          type="button"
          role="switch"
          aria-checked={inStockOnly}
          aria-labelledby="stock-label"
          onClick={() => onInStock(!inStockOnly)}
          className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
            inStockOnly ? "bg-orange-500" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
              inStockOnly ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="w-full cursor-pointer rounded-lg border border-gray-200 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
      >
        Clear filters
      </button>
    </aside>
  );
}
