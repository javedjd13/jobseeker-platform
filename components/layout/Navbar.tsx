export function Navbar({ title }: { title: string }) {
    return (
        <header className="bg-white border-b px-6 py-3 shadow-sm">
            <h1 className="text-xl font-semibold">{title}</h1>
        </header>
    );
}
