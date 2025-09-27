import Link from "next/link";

export function Sidebar({ menu }: { menu: { label: string; href: string }[] }) {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-lg font-bold mb-4">Menu</h2>
      <nav className="flex flex-col gap-2">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded px-3 py-2 hover:bg-gray-700"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
