import { Link } from 'react-router';
import { motion } from 'motion/react';
import type { UseQueryResult } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { MealDetail } from '../types/meal';

interface RecipeCardProps {
    query: UseQueryResult<MealDetail>;
    tilt: number;
    onRemove: () => void;
}

const FRAME =
    'flex h-full flex-col border-[1.5px] border-primary bg-white p-4 shadow-[0_14px_24px_-16px_rgb(21_44_119/0.55)] outline-1 -outline-offset-[7px] outline-primary';

export function RecipeCard({ query, tilt, onRemove }: RecipeCardProps) {
    const { data: meal, error, isError, fetchStatus, refetch } = query;
    const offline = !meal && fetchStatus === 'paused';
    const removeButton = (
        <Button
            variant="outline"
            onClick={onRemove}
            aria-label={meal ? `Remove ${meal.strMeal}` : 'Remove this recipe'}
            className="h-9 rounded-full border-destructive px-4 text-destructive hover:bg-destructive hover:text-white"
        >
            Remove
        </Button>
    );

    if (!meal) {
        if (isError || offline) {
            return (
                <div role="alert" className={`${FRAME} min-h-80 items-center justify-center gap-3 text-center`}>
                    <h2 className="font-heading text-xl">Couldn&apos;t load this recipe</h2>
                    <p className="text-sm text-muted-foreground">
                        {offline ? 'You appear to be offline.' : error?.message}
                    </p>
                    <div className="flex gap-2">
                        <Button className="h-9 rounded-full px-4" onClick={() => void refetch()}>
                            Retry
                        </Button>
                        {removeButton}
                    </div>
                </div>
            );
        }

        return (
            <div className={`${FRAME} gap-3`} aria-busy="true" aria-label="Loading recipe">
                <Skeleton className="mt-2 h-7 w-3/4" />
                <Skeleton className="aspect-[3/2] w-full" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-full rounded-full" />
            </div>
        );
    }

    return (
        <motion.article
            className={FRAME}
            initial={false}
            animate={{ rotate: tilt, y: 0 }}
            whileHover={{ rotate: 0, y: -10 }}
        >
            <h2 className="flex min-h-16 items-end border-b-2 border-destructive px-1 pb-2.5 font-heading text-xl leading-tight">
                {meal.strMeal}
            </h2>
            <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                loading="lazy"
                className="mt-3 aspect-[3/2] w-full object-cover"
            />
            <p className="px-1 py-2.5 text-sm text-muted-foreground">
                {[meal.strCategory, meal.strArea].filter(Boolean).join(' · ')}
            </p>
            <div className="mt-auto flex justify-between gap-2 px-1 pb-1">
                <Link
                    to={`/meal/${meal.idMeal}`}
                    className={cn(buttonVariants(), 'h-9 rounded-full px-4')}
                >
                    Details
                </Link>
                {removeButton}
            </div>
        </motion.article>
    );
}
