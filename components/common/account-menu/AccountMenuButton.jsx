import { RiUserFollowLine, RiArrowDownSLine } from "react-icons/ri";

export default function AccountMenuButton({ name, open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-label="Open account menu"
      className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-gray-800 cursor-pointer transition-colors hover:bg-orange-50 ${
        open ? "bg-gray-100" : ""
      }`}
    >
      <RiUserFollowLine className="w-6 h-6 text-orange-500" />
      <span className="hidden lg:inline max-w-[110px] truncate">Hi, {name}</span>
      <RiArrowDownSLine
        className={`w-5 h-5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      />
    </button>
  );
}
