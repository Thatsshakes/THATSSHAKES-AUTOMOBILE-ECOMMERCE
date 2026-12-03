export const PRICE_MAX = 150000;

export const VEHICLES = [
  "All vehicles",
  "2019 Toyota Corolla 1.8",
  "2016 Honda Accord 2.4",
  "2014 Toyota Camry 2.5",
  "2018 Lexus RX 350",
];

// SAMPLE DATA: i need to work on this thoroughly next and replace with my real products and exact prices (from my database later). For now it's only brakepad that's been addedso far
export const PARTS = [
  { id: 1, brand: "Brembo", name: "Front brake pad set", partNumber: "BP-2041", price: 68500, stock: "In stock", image: "/images/productcards/frontbrake-pads-set.jpg" },
  { id: 2, brand: "Bosch", name: "Oil filter", partNumber: "OF-1182", price: 12500, stock: "In stock", image: "/images/products/oil-filter.jpg" },
  { id: 3, brand: "TRW", name: "Brake disc 280mm", partNumber: "BD-3307", price: 52000, stock: "Low stock", image: "/images/products/brake-disc.jpg" },
  { id: 4, brand: "NGK", name: "Spark plug iridium x4", partNumber: "SP-7710", price: 36000, stock: "In stock", image: "/images/products/spark-plugs.jpg" },
  { id: 5, brand: "Ferodo", name: "Rear brake shoes", partNumber: "BS-5521", price: 42500, stock: "In stock", image: "/images/products/rear-brake-shoes.jpg" },
  { id: 6, brand: "ATE", name: "Brake fluid DOT4 1L", partNumber: "BF-0094", price: 10500, stock: "In stock", image: "/images/products/brake-fluid.jpg" },
  { id: 7, brand: "Brembo", name: "Rear brake pad set", partNumber: "BP-2042", price: 59000, stock: "In stock", image: "/images/products/rear-brake-pads.jpg" },
  { id: 8, brand: "Bosch", name: "Air filter", partNumber: "AF-3310", price: 14800, stock: "Out of stock", image: "/images/products/air-filter.jpg" },
  { id: 9, brand: "TRW", name: "Front brake pad set", partNumber: "BP-2088", price: 61000, stock: "In stock", image: "/images/products/trw-brake-pads.jpg" },
  { id: 10, brand: "Ferodo", name: "Front brake disc pair", partNumber: "BD-4410", price: 96000, stock: "Low stock", image: "/images/products/ferodo-brake-disc.jpg" },
  { id: 11, brand: "ATE", name: "Brake hose kit", partNumber: "BH-2201", price: 24500, stock: "In stock", image: "/images/products/brake-hose.jpg" },
  { id: 12, brand: "NGK", name: "Ignition coil", partNumber: "IC-6001", price: 48000, stock: "In stock", image: "/images/products/ignition-coil.jpg" },
  { id: 13, brand: "Bosch", name: "Wiper blade set", partNumber: "WB-7712", price: 18000, stock: "In stock", image: "/images/products/wiper-blades.jpg" },
  { id: 14, brand: "Brembo", name: "Brake caliper repair kit", partNumber: "CR-1109", price: 38500, stock: "Out of stock", image: "/images/products/caliper-kit.jpg" },
];

export const BRANDS = [...new Set(PARTS.map((p) => p.brand))].sort();

