import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { MotionConfig, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Dices, Heart, LayoutGrid, Utensils, UsersRound } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCollectionStore } from '../store/useCollectionStore';

const NAV_ITEMS = [
    { to: '/', label: 'Items', icon: LayoutGrid },
    { to: '/collection', label: 'Collection', icon: Heart },
    { to: '/random', label: 'Random', icon: Dices },
    { to: '/about', label: 'About', icon: UsersRound },
];

/** Routes whose page sits on the cobalt ground. */
const ENAMEL_ROUTES = ['/collection', '/random', '/about'];

export function RootLayout() {
    const count = useCollectionStore((state) => state.savedIds.length);
    const { pathname } = useLocation();
    const [hovered, setHovered] = useState<string | null>(null);
    const [compact, setCompact] = useState(false);
    const { scrollY } = useScroll();

    // Two thresholds, so the bar changing height cannot make itself flicker.
    useMotionValueEvent(scrollY, 'change', (y) => {
        setCompact((current) => (y > 40 ? true : y < 10 ? false : current));
    });

    const current = pathname.startsWith('/meal/') ? '/' : pathname;
    const lit = hovered ?? current;

    return (
        <MotionConfig reducedMotion="user">
            <div
                className={cn(
                    'flex min-h-screen flex-col pb-24 md:pb-0',
                    ENAMEL_ROUTES.includes(pathname) ? 'bg-primary' : 'bg-background'
                )}
            >
                <header className="sticky top-0 z-20 px-3 pt-3 pb-1 md:px-5">
                    <nav
                        aria-label="Main"
                        className={cn(
                            'mx-auto flex max-w-[1080px] items-center justify-center rounded-full border-[1.5px] border-primary bg-white px-3.5 shadow-[0_10px_26px_-14px_rgb(10_20_70/0.7)] outline-1 -outline-offset-6 outline-primary transition-[padding] duration-300 md:justify-between',
                            compact ? 'py-1.5' : 'py-2.5'
                        )}
                    >
                        <NavLink to="/" className="group flex items-center gap-2.5 rounded-full">
                            <span className="grid size-10 place-items-center rounded-full bg-primary text-white ring-1 ring-white/80 ring-inset transition-transform duration-500 group-hover:-rotate-[25deg]">
                                <Utensils className="size-5" aria-hidden="true" />
                            </span>
                            <span className="font-heading text-xl text-enamel-deep">MealExplorer</span>
                        </NavLink>

                        <motion.div
                            layoutRoot
                            className="fixed inset-x-2.5 bottom-2.5 flex gap-0.5 rounded-[1.6rem] border-[1.5px] border-primary bg-white p-1 shadow-[0_10px_30px_-8px_rgb(10_20_70/0.7)] md:static md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none"
                        >
                            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    end
                                    onPointerEnter={() => setHovered(to)}
                                    onPointerLeave={() => setHovered(null)}
                                    onFocus={() => setHovered(to)}
                                    onBlur={() => setHovered(null)}
                                    className={cn(
                                        'relative flex flex-1 flex-col items-center gap-0.5 rounded-[1.25rem] px-1 py-2 text-xs font-semibold transition-colors md:flex-none md:flex-row md:gap-2 md:rounded-full md:px-4 md:py-2.5 md:text-sm',
                                        lit === to ? 'text-white' : 'text-enamel-deep'
                                    )}
                                >
                                    {lit === to && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 bg-primary"
                                            style={{ borderRadius: 20 }}
                                            transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
                                        />
                                    )}
                                    <Icon className="relative size-[18px]" aria-hidden="true" />
                                    <span className="relative">{label}</span>
                                    {to === '/collection' && (
                                        <motion.span
                                            key={count}
                                            initial={{ scale: 1.55 }}
                                            animate={{ scale: 1 }}
                                            className="absolute top-1 left-1/2 ml-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-destructive px-1 text-xs text-white tabular-nums md:relative md:top-0 md:left-0 md:ml-0"
                                        >
                                            {count}
                                        </motion.span>
                                    )}
                                </NavLink>
                            ))}
                        </motion.div>
                    </nav>
                </header>
                <main className="flex-1">
                    <Outlet />
                </main>
            </div>
        </MotionConfig>
    );
}
