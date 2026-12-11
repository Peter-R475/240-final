import { Outlet } from 'react-router';

/** The padded column that the Items and Detail pages are laid out for. */
export function ContainedLayout() {
    return (
        <div className="mx-auto max-w-[1120px] px-4 pt-8 pb-12 md:px-5">
            <Outlet />
        </div>
    );
}
