export default function AccountMenuHeader({ name, email }) {
  return (
    <div className="px-4 py-3 border-b border-gray-100">
      <p className="text-sm font-semibold text-gray-900 truncate">{name}</p>
      <p className="text-xs text-gray-500 truncate">{email}</p>
    </div>
  );
}
