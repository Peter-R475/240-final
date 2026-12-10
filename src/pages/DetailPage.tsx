import { Link, useParams } from 'react-router';
import { useMealDetail } from '../hooks/useMeals';
import { extractIngredients } from '../types/meal';
import { useCollectionStore } from '../store/useCollectionStore';

export function DetailPage() {
    const { id } = useParams<{ id: string }>();
    const { data: meal, isPending, isError, error, refetch } = useMealDetail(id);

    const savedIds = useCollectionStore((state) => state.savedIds);
    const toggleSave = useCollectionStore((state) => state.toggleSave);

    if (isPending) {
        return (
            <div className="space-y-6">
                <div className="skeleton h-8 w-40" />
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="skeleton h-80 w-full rounded-xl" />
                    <div className="space-y-4">
                        <div className="skeleton h-8 w-3/4" />
                        <div className="skeleton h-5 w-1/3" />
                        <div className="skeleton h-40 w-full" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError || !meal) {
        return (
            <div role="alert" className="alert alert-error">
                <span>{error instanceof Error ? error.message : 'Unable to load recipe'}</span>
                <div className="flex gap-2">
                    <button type="button" onClick={() => refetch()} className="btn btn-sm">
                        Retry
                    </button>
                    <Link to="/" className="btn btn-ghost btn-sm">
                        Back to Items
                    </Link>
                </div>
            </div>
        );
    }

    const ingredients = extractIngredients(meal);
    const isSaved = savedIds.includes(meal.idMeal);

    return (
        <article className="space-y-8">
            <div className="flex items-center justify-between">
                <Link to="/" className="btn btn-ghost btn-sm">
                    &larr; Back to Recipes
                </Link>
                <button
                    type="button"
                    onClick={() => toggleSave(meal.idMeal)}
                    className={`btn btn-sm ${isSaved ? 'btn-secondary' : 'btn-primary'}`}
                >
                    {isSaved ? 'Remove from Collection' : 'Save to Collection'}
                </button>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="w-full rounded-xl object-cover shadow-md"
                />

                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">{meal.strMeal}</h1>
                    <div className="flex flex-wrap gap-2">
                        <span className="badge badge-primary">{meal.strCategory}</span>
                        <span className="badge badge-outline">{meal.strArea}</span>
                    </div>

                    <div className="card bg-base-200 p-4">
                        <h2 className="mb-3 text-lg font-semibold">
                            Ingredients ({ingredients.length})
                        </h2>
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm">
                            {ingredients.map((item, index) => (
                                <li key={`${item.ingredient}-${index}`} className="flex justify-between border-b border-base-300 pb-1">
                                    <span className="font-medium">{item.ingredient}</span>
                                    <span className="opacity-75">{item.measure}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {meal.strYoutube && (
                        <a
                            href={meal.strYoutube}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-outline btn-sm"
                        >
                            Watch Video Tutorial
                        </a>
                    )}
                </div>
            </div>

            <div className="card bg-base-100 border border-base-300 p-6 space-y-3">
                <h2 className="text-xl font-semibold">Instructions</h2>
                <p className="whitespace-pre-line leading-relaxed">{meal.strInstructions}</p>
            </div>
        </article>
    );
}