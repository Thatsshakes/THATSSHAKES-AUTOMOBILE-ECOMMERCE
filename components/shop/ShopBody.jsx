"use client";

import { useMemo, useRef, useState } from "react";
import { FiPackage } from "react-icons/fi";
import { PARTS, BRANDS, VEHICLES, PRICE_MAX } from "@/data/parts";
import ShopHeading from "./ShopHeading";
import FilterSidebar from "./FilterSidebar";
import ShopToolbar from "./ShopToolbar";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

const PAGE_SIZE = 6;

const SORTERS = {
  best: null,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

export default function ShopBody() {
  const topRef = useRef(null);
  const [vehicle, setVehicle] = useState(VEHICLES[0]);
  const [selectedBrands, setSelectedBrands] = useState([]); // empty = all brands
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("best");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const list = PARTS.filter(
      (p) =>
        (selectedBrands.length === 0 || selectedBrands.includes(p.brand)) &&
        p.price <= maxPrice &&
        (!inStockOnly || p.stock !== "Out of stock")
    );
    const sorter = SORTERS[sort];
    return sorter ? [...list].sort(sorter) : list;
  }, [selectedBrands, maxPrice, inStockOnly, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setPage(1);
  };

  const clearFilters = () => {
    setVehicle(VEHICLES[0]);
    setSelectedBrands([]);
    setMaxPrice(PRICE_MAX);
    setInStockOnly(false);
    setPage(1);
  };

  const changePage = (p) => {
    setPage(p);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Placeholder: connect this to your cart later
  const handleAdd = (part) => {
    console.log("Add to cart:", part.partNumber);
  };

  return (
    <section ref={topRef} className="bg-[#F4F5F7]">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 lg:px-6">
        <ShopHeading title="Brake parts" count={filtered.length} />

        <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar: always visible on large screens, toggled on small ones */}
          <div className={`${filtersOpen ? "block" : "hidden"} lg:sticky lg:top-24 lg:block`}>
            <FilterSidebar
              vehicles={VEHICLES}
              vehicle={vehicle}
              onVehicle={setVehicle}
              brands={BRANDS}
              selectedBrands={selectedBrands}
              onToggleBrand={toggleBrand}
              maxPrice={maxPrice}
              priceMax={PRICE_MAX}
              onPrice={(v) => {
                setMaxPrice(v);
                setPage(1);
              }}
              inStockOnly={inStockOnly}
              onInStock={(v) => {
                setInStockOnly(v);
                setPage(1);
              }}
              onClear={clearFilters}
            />
          </div>

          <div>
            <ShopToolbar
              sort={sort}
              onSort={(v) => {
                setSort(v);
                setPage(1);
              }}
              onToggleFilters={() => setFiltersOpen((v) => !v)}
            />

            {visible.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((part) => (
                  <ProductCard key={part.id} part={part} onAdd={handleAdd} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
                <FiPackage className="mb-3 h-10 w-10 text-gray-300" />
                <h2 className="text-lg font-semibold text-gray-900">No parts match your filters</h2>
                <p className="mt-1 text-sm text-gray-500">Try removing a filter or raising the price limit.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 cursor-pointer rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 active:bg-black"
                >
                  Clear filters
                </button>
              </div>
            )}

            <Pagination page={currentPage} totalPages={totalPages} onChange={changePage} />
          </div>
        </div>
      </div>
    </section>
  );
}

