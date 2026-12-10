import { Outlet } from 'react-router';

/** The padded column that the Items and Detail pages are laid out for. */
export function ContainedLayout() {
    return (
        <div className="container mx-auto p-4 md:p-6">
            <Outlet />
        </div>
    );
}
