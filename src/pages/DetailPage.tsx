import { Link, useParams } from 'react-router';
import { ArrowLeft, Heart, Play } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { saveButtonClass } from '@/lib/save-button';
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
            <div className="space-y-6 rounded-2xl bg-white p-4 md:p-8" aria-busy="true" aria-label="Loading recipe">
                <Skeleton className="h-10 w-2/3" />
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <Skeleton className="aspect-square w-full" />
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-64 w-full" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError || !meal) {
        return (
            <div role="alert" className="space-y-3 rounded-2xl bg-white px-4 py-16 text-center">
                <h1 className="font-heading text-2xl">Couldn&apos;t open this recipe</h1>
                <p className="text-muted-foreground">
                    {error instanceof Error ? error.message : 'Unable to load recipe'}
                </p>
                <div className="flex justify-center gap-2">
                    <Button type="button" onClick={() => refetch()} className="h-10 rounded-full px-5">
                        Retry
                    </Button>
                    <Link to="/" className={cn(buttonVariants({ variant: 'ghost' }), 'h-10 rounded-full px-4')}>
                        Back to Items
                    </Link>
                </div>
            </div>
        );
    }

    const ingredients = extractIngredients(meal);
    const isSaved = savedIds.includes(meal.idMeal);

    return (
        <article>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    to="/"
                    className={cn(
                        buttonVariants({ variant: 'ghost' }),
                        'h-10 rounded-full border-white px-4 text-white hover:bg-white hover:text-primary'
                    )}
                >
                    <ArrowLeft aria-hidden="true" />
                    Back to Recipes
                </Link>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => toggleSave(meal.idMeal)}
                    className={cn(saveButtonClass(isSaved), 'h-10 border-white', !isSaved && 'bg-white')}
                >
                    <Heart className={cn(isSaved && 'fill-current')} aria-hidden="true" />
                    {isSaved ? 'Remove from Collection' : 'Save to Collection'}
                </Button>
            </div>

            <div className="mt-5 rounded-2xl bg-white p-3 md:p-4">
                <div className="recipe-frame px-4 py-6 md:px-10 md:py-9">
                    <header className="border-b-2 border-destructive pb-4">
                        <h1 className="font-heading text-3xl leading-tight text-balance md:text-5xl">{meal.strMeal}</h1>
                        <p className="mt-2 text-muted-foreground">
                            {[meal.strCategory, meal.strArea].filter(Boolean).join(' · ')}
                        </p>
                    </header>

                    <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-2">
                        <div className="space-y-4">
                            <img
                                src={meal.strMealThumb}
                                alt={meal.strMeal}
                                className="aspect-square w-full bg-muted object-cover"
                            />
                            {meal.strYoutube && (
                                <a
                                    href={meal.strYoutube}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={cn(buttonVariants(), 'h-10 w-full rounded-full')}
                                >
                                    <Play aria-hidden="true" />
                                    Watch Video Tutorial
                                </a>
                            )}
                        </div>

                        <div>
                            <h2 className="mb-3 font-heading text-2xl text-enamel-deep">
                                Ingredients ({ingredients.length})
                            </h2>
                            <ul>
                                {ingredients.map((item, index) => (
                                    <li
                                        key={`${item.ingredient}-${index}`}
                                        className="flex justify-between gap-4 border-b border-enamel-tint py-2"
                                    >
                                        <span className="font-medium">{item.ingredient}</span>
                                        <span className="text-right text-muted-foreground">{item.measure}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <section className="mt-10">
                        <h2 className="mb-3 font-heading text-2xl text-enamel-deep">Instructions</h2>
                        {/* Ruled like an index card: one rule per line of text. */}
                        <p className="max-w-[70ch] bg-[repeating-linear-gradient(transparent_0_calc(2rem-1px),var(--enamel-tint)_calc(2rem-1px)_2rem)] leading-8 break-words whitespace-pre-line">
                            {meal.strInstructions}
                        </p>
                    </section>
                </div>
            </div>
        </article>
    );
}
