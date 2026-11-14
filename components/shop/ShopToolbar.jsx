import { FiSliders } from "react-icons/fi";

export default function ShopToolbar({ sort, onSort, onToggleFilters }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      {/* Only shows on phones and tablets, where the sidebar is hidden */}
      <button
        type="button"
        onClick={onToggleFilters}
        className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 lg:hidden"
      >
        <FiSliders className="h-4 w-4" />
        Filters
      </button>

      <div className="ml-auto flex items-center gap-2 text-sm">
        <label htmlFor="sort" className="text-gray-500">Sort:</label>
        <select
          id="sort"
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-200"
        >
          <option value="best">Best match</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>
    </div>
  );
}
