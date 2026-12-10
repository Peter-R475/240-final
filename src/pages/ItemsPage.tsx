import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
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
        <section className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Recipes Catalog</h1>
                    <p className="text-sm opacity-70">
                        Showing {paginatedMeals.length} of {meals.length} meals (Page {currentPage} of {totalPages})
                    </p>
                </div>

                <form onSubmit={handleSearch} className="join w-full sm:w-auto">
                    <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Search meal name..."
                        className="input input-bordered join-item w-full sm:w-64"
                    />
                    <button type="submit" className="btn btn-primary join-item">
                        Search
                    </button>
                    {query && (
                        <button type="button" onClick={handleReset} className="btn btn-ghost join-item">
                            Reset
                        </button>
                    )}
                </form>
            </div>

            {isPending && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: ITEMS_PER_PAGE }).map((_, idx) => (
                        <div key={idx} className="card bg-base-200 p-4 space-y-3">
                            <div className="skeleton h-48 w-full" />
                            <div className="skeleton h-5 w-3/4" />
                            <div className="skeleton h-4 w-1/2" />
                        </div>
                    ))}
                </div>
            )}

            {isError && (
                <div role="alert" className="alert alert-error">
                    <span>{error instanceof Error ? error.message : 'Network error'}</span>
                    <button type="button" onClick={() => refetch()} className="btn btn-sm">
                        Retry
                    </button>
                </div>
            )}

            {!isPending && !isError && meals.length === 0 && (
                <div className="alert">
                    <span>No meals matched "{query}".</span>
                </div>
            )}

            {!isPending && !isError && paginatedMeals.length > 0 && (
                <>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {paginatedMeals.map((meal) => {
                            const isSaved = savedIds.includes(meal.idMeal);
                            return (
                                <article key={meal.idMeal} className="card bg-base-100 shadow-md">
                                    <figure>
                                        <img
                                            src={meal.strMealThumb}
                                            alt={meal.strMeal}
                                            className="h-48 w-full object-cover"
                                            loading="lazy"
                                        />
                                    </figure>
                                    <div className="card-body p-4">
                                        <div className="flex flex-wrap gap-1">
                                            <span className="badge badge-outline badge-sm">{meal.strCategory}</span>
                                            <span className="badge badge-ghost badge-sm">{meal.strArea}</span>
                                        </div>
                                        <h2 className="card-title text-base line-clamp-1">{meal.strMeal}</h2>
                                        <div className="card-actions mt-2 justify-between items-center">
                                            <button
                                                type="button"
                                                onClick={() => toggleSave(meal.idMeal)}
                                                className={`btn btn-sm ${isSaved ? 'btn-secondary' : 'btn-outline'}`}
                                            >
                                                {isSaved ? 'Saved' : 'Save'}
                                            </button>
                                            <Link to={`/meal/${meal.idMeal}`} className="btn btn-primary btn-sm">
                                                Details
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex justify-center pt-4">
                            <div className="join">
                                <button
                                    type="button"
                                    disabled={currentPage === 1}
                                    onClick={() => goToPage(currentPage - 1)}
                                    className="btn join-item"
                                >
                                    « Prev
                                </button>
                                <button type="button" className="btn join-item pointer-events-none">
                                    Page {currentPage} / {totalPages}
                                </button>
                                <button
                                    type="button"
                                    disabled={currentPage === totalPages}
                                    onClick={() => goToPage(currentPage + 1)}
                                    className="btn join-item"
                                >
                                    Next »
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}