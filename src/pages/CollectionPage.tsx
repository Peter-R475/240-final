import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RecipeCard } from '@/components/RecipeCard';
import { useSavedMeals } from '../hooks/useSavedMeals';
import { useCollectionStore } from '../store/useCollectionStore';

const ALL = 'All';

export function CollectionPage() {
    const savedIds = useCollectionStore((state) => state.savedIds);
    const toggleSave = useCollectionStore((state) => state.toggleSave);
    const clearCollection = useCollectionStore((state) => state.clearCollection);
    const [searchParams, setSearchParams] = useSearchParams();
    const [confirmOpen, setConfirmOpen] = useState(false);

    const newestFirst = [...savedIds].reverse();
    const queries = useSavedMeals(newestFirst);
    const entries = newestFirst.map((id, index) => ({ id, query: queries[index] }));

    const categories = [
        ALL,
        ...new Set(entries.flatMap(({ query }) => (query.data ? [query.data.strCategory] : []))),
    ];
    const requested = searchParams.get('category');
    const active = requested && categories.includes(requested) ? requested : ALL;
    const visible =
        active === ALL ? entries : entries.filter(({ query }) => query.data?.strCategory === active);

    const selectCategory = (category: string) => {
        setSearchParams(category === ALL ? {} : { category }, { replace: true });
    };

    return (
        <section className="mx-auto max-w-[1120px] px-4 pb-12 md:px-5">
            <div className="flex flex-wrap items-end justify-between gap-4 pt-8 text-white">
                <div>
                    <h1 className="font-heading text-4xl md:text-6xl">My recipe box</h1>
                    <p className="mt-2 text-enamel-tint tabular-nums">
                        {savedIds.length} saved {savedIds.length === 1 ? 'recipe' : 'recipes'}
                    </p>
                </div>

                {savedIds.length > 0 && (
                    <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                        <AlertDialogTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    className="h-10 rounded-full border-white px-5 text-white hover:bg-white hover:text-primary"
                                />
                            }
                        >
                            Clear all
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Empty your recipe box?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This removes all {savedIds.length} saved recipes from this browser.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Keep them</AlertDialogCancel>
                                <AlertDialogAction
                                    variant="destructive"
                                    onClick={() => {
                                        clearCollection();
                                        setConfirmOpen(false);
                                    }}
                                >
                                    Clear all
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                )}
            </div>

            <Tabs value={active} onValueChange={(value) => selectCategory(String(value))} className="mt-7 gap-0">
                {savedIds.length > 0 && (
                    <TabsList
                        aria-label="Filter by category"
                        className="w-full items-end justify-start gap-1 overflow-x-auto rounded-none bg-transparent p-0 px-3.5 [scrollbar-width:none] group-data-horizontal/tabs:h-12"
                    >
                        {categories.map((category) => (
                            <TabsTrigger
                                key={category}
                                value={category}
                                className="h-10 flex-none rounded-t-xl rounded-b-none bg-enamel-tint px-5 font-semibold text-enamel-deep hover:text-enamel-deep data-active:h-12 data-active:bg-white data-active:text-enamel-deep group-data-[variant=default]/tabs-list:data-active:shadow-none"
                            >
                                {category}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                )}

                <TabsContent value={active} className="rounded-2xl bg-white p-4 md:p-8">
                    <ul className="relative grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-x-6 gap-y-8">
                        <AnimatePresence mode="popLayout" initial={false}>
                            {visible.map(({ id, query }) => (
                                <motion.li
                                    key={id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.92 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, y: 40, rotate: 4 }}
                                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <RecipeCard
                                        query={query}
                                        tilt={Number(id) % 2 === 0 ? -1.1 : 0.9}
                                        onRemove={() => toggleSave(id)}
                                    />
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </ul>

                    {savedIds.length === 0 && (
                        <div className="space-y-3 py-16 text-center">
                            <h2 className="font-heading text-2xl">Your recipe box is empty</h2>
                            <p className="text-muted-foreground">
                                Save a recipe from Items and it will show up here.
                            </p>
                            <Link to="/" className={cn(buttonVariants(), 'h-10 rounded-full px-5')}>
                                Browse recipes
                            </Link>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </section>
    );
}
