import Link from "next/link";

export default function ShopHeading({ title, count }) {
  return (
    <div className="mb-6">
      <nav aria-label="Breadcrumb" className="mb-2 text-xs text-gray-500">
        <Link href="/" className="hover:text-orange-500">Home</Link>
        {" > "}
        <Link href="/shop" className="hover:text-orange-500">Shop</Link>
        {" > "}
        <span className="text-gray-700">{title}</span>
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-gray-500">
        {count} {count === 1 ? "result" : "results"}
      </p>
    </div>
  );
}
