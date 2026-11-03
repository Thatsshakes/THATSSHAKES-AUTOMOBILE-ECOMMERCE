import Link from "next/link";
import { MENU_ITEMS } from "./MenuItems";

export default function AccountMenuLinks({ onNavigate }) {
  return (
    <div className="py-1">
      {MENU_ITEMS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          role="menuitem"
          onClick={onNavigate}
          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-800 active:text-orange-500 hover:bg-orange-50 transition-colors"
        >
          <Icon className="w-5 h-5" />
          {label}
        </Link>
      ))}
    </div>
  );
}
