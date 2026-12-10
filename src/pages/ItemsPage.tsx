import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ChevronLeft, ChevronRight, Heart, Search } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { saveButtonClass } from '@/lib/save-button';
import { useMeals } from '../hooks/useMeals';
import { useCollectionStore } from '../store/useCollectionStore';

const ITEMS_PER_PAGE = 20;

export function ItemsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') ?? '';
    const rawPage = Number(searchParams.get('page') ?? '1');

    const [searchInput, setSearchInput] = useState(query);

    const { data: meals = [], isPending, isError, error, refetch } = useMeals(query);
    const savedIds = useCollectionStore((state) => state.savedIds);
    const toggleSave = useCollectionStore((state) => state.toggleSave);

    const totalPages = Math.max(1, Math.ceil(meals.length / ITEMS_PER_PAGE));
    const currentPage = Number.isNaN(rawPage)
        ? 1
        : Math.min(Math.max(1, rawPage), totalPages);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedMeals = meals.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const goToPage = (page: number) => {
        const nextParams = new URLSearchParams(searchParams);
        if (page <= 1) {
            nextParams.delete('page');
        } else {
            nextParams.set('page', String(page));
        }
        setSearchParams(nextParams);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmed = searchInput.trim();
        const nextParams = new URLSearchParams();
        if (trimmed) nextParams.set('q', trimmed);
        setSearchParams(nextParams); // Resets page to 1 automatically
    };

    const handleReset = () => {
        setSearchInput('');
        setSearchParams({});
    };

    return (
        <section>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="text-white">
                    <h1 className="font-heading text-4xl text-balance md:text-6xl">Recipes Catalog</h1>
                    <p className="mt-2 text-enamel-tint tabular-nums">
                        Showing {paginatedMeals.length} of {meals.length} meals (Page {currentPage} of {totalPages})
                    </p>
                </div>

                <form
                    onSubmit={handleSearch}
                    className="flex w-full items-center gap-1 rounded-full bg-white p-1.5 lg:w-auto"
                >
                    <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Search meal name..."
                        aria-label="Search meal name"
                        className="h-10 min-w-0 flex-1 rounded-full bg-transparent px-3.5 caret-destructive outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 lg:w-60"
                    />
                    <Button type="submit" className="h-10 rounded-full px-4">
                        <Search aria-hidden="true" />
                        Search
                    </Button>
                    {query && (
                        <Button type="button" variant="ghost" onClick={handleReset} className="h-10 rounded-full px-3">
                            Reset
                        </Button>
                    )}
                </form>
            </div>

            <div className="mt-7 rounded-2xl bg-white p-4 md:p-8">
                {isPending && (
                    <div
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                        aria-busy="true"
                        aria-label="Loading recipes"
                    >
                        {Array.from({ length: ITEMS_PER_PAGE }).map((_, idx) => (
                            <div key={idx} className="recipe-frame space-y-3 p-4">
                                <Skeleton className="mt-2 h-7 w-3/4" />
                                <Skeleton className="aspect-[3/2] w-full" />
                                <Skeleton className="h-4 w-1/2" />
                                <Skeleton className="h-9 w-full rounded-full" />
                            </div>
                        ))}
                    </div>
                )}

                {isError && (
                    <div role="alert" className="space-y-3 py-16 text-center">
                        <h2 className="font-heading text-2xl">Couldn&apos;t load the recipes</h2>
                        <p className="text-muted-foreground">
                            {error instanceof Error ? error.message : 'Network error'}
                        </p>
                        <Button type="button" onClick={() => refetch()} className="h-10 rounded-full px-5">
                            Retry
                        </Button>
                    </div>
                )}

                {!isPending && !isError && meals.length === 0 && (
                    <p className="py-16 text-center font-heading text-2xl break-words">
                        No meals matched "{query}".
                    </p>
                )}

                {!isPending && !isError && paginatedMeals.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {paginatedMeals.map((meal) => {
                                const isSaved = savedIds.includes(meal.idMeal);
                                return (
                                    <article
                                        key={meal.idMeal}
                                        className="recipe-frame flex flex-col p-4 transition-transform duration-300 ease-out hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                    >
                                        <div className="flex min-h-16 items-end border-b-2 border-destructive px-1 pb-2.5">
                                            <h2 className="line-clamp-2 font-heading text-lg leading-tight">
                                                {meal.strMeal}
                                            </h2>
                                        </div>
                                        <img
                                            src={meal.strMealThumb}
                                            alt={meal.strMeal}
                                            className="mt-3 aspect-[3/2] w-full bg-muted object-cover"
                                            loading="lazy"
                                        />
                                        <p className="px-1 py-2.5 text-sm text-muted-foreground">
                                            {[meal.strCategory, meal.strArea].filter(Boolean).join(' · ')}
                                        </p>
                                        <div className="mt-auto flex justify-between gap-2 px-1 pb-1">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                aria-pressed={isSaved}
                                                onClick={() => toggleSave(meal.idMeal)}
                                                className={saveButtonClass(isSaved)}
                                            >
                                                <Heart className={cn(isSaved && 'fill-current')} aria-hidden="true" />
                                                {isSaved ? 'Saved' : 'Save'}
                                            </Button>
                                            <Link
                                                to={`/meal/${meal.idMeal}`}
                                                className={cn(buttonVariants(), 'h-9 rounded-full px-4')}
                                            >
                                                Details
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        {totalPages > 1 && (
                            <nav aria-label="Pagination" className="flex items-center justify-center gap-3 pt-8">
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={currentPage === 1}
                                    onClick={() => goToPage(currentPage - 1)}
                                    className="h-10 rounded-full border-primary px-4 text-primary"
                                >
                                    <ChevronLeft aria-hidden="true" />
                                    Prev
                                </Button>
                                <span className="text-sm font-semibold text-enamel-deep tabular-nums">
                                    Page {currentPage} / {totalPages}
                                </span>
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={currentPage === totalPages}
                                    onClick={() => goToPage(currentPage + 1)}
                                    className="h-10 rounded-full border-primary px-4 text-primary"
                                >
                                    Next
                                    <ChevronRight aria-hidden="true" />
                                </Button>
                            </nav>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
