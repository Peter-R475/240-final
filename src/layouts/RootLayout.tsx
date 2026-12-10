import { NavLink, Outlet } from 'react-router';
import { useCollectionStore } from '../store/useCollectionStore';

export function RootLayout() {
    const count = useCollectionStore((state) => state.savedIds.length);

    const navClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';

    return (
        <div className="min-h-screen flex flex-col bg-base-100">
            <header className="navbar bg-base-200 px-4 shadow-sm">
                <div className="flex-1 font-bold text-lg">MealExplorer</div>
                <nav className="flex gap-2">
                    <NavLink to="/" end className={navClass}>Items</NavLink>
                    <NavLink to="/collection" className={navClass}>
                        Collection ({count})
                    </NavLink>
                    <NavLink to="/random" className={navClass}>Random</NavLink>
                    <NavLink to="/about" className={navClass}>About</NavLink>
                </nav>
            </header>
            <main className="flex-1 container mx-auto p-4 md:p-6">
                <Outlet />
            </main>
        </div>
    );
}