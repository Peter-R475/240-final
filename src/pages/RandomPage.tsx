import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, LoaderCircle, Utensils } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useRandomMeal } from '../hooks/useRandomMeal';
import { useCollectionStore } from '../store/useCollectionStore';
import { extractIngredients } from '../types/meal';

const CARD =
    'absolute inset-0 flex flex-col border-[1.5px] border-primary bg-white p-4 shadow-[0_24px_40px_-18px_rgb(6_12_48/0.8)] outline-1 -outline-offset-[7px] outline-primary';

export function RandomPage() {
    const { data: meal, error, isError, isFetching, fetchStatus, refetch } = useRandomMeal();
    const savedIds = useCollectionStore((state) => state.savedIds);
    const toggleSave = useCollectionStore((state) => state.toggleSave);

    const offline = fetchStatus === 'paused';
    const shuffling = isFetching && !offline;
    const face = !isFetching && !isError && meal ? meal : null;
    const isSaved = face ? savedIds.includes(face.idMeal) : false;

    return (
        <section className="mx-auto flex max-w-[1120px] flex-col items-center overflow-x-clip px-4 pb-12 text-center md:px-5">
            <h1 className="pt-8 font-heading text-4xl text-white md:text-6xl">Draw a recipe</h1>
            <p className="mt-2 text-enamel-tint">Can&apos;t decide what to cook? Let the box choose.</p>

            <div className="relative mt-6 h-[min(31rem,max(22rem,calc(100svh-24rem)))] w-full max-w-[22rem] md:mt-9 [perspective:1200px]">
                {/* The rest of the deck */}
                <div aria-hidden="true" className="absolute inset-0 -rotate-6 bg-enamel-tint" />
                <div aria-hidden="true" className="absolute inset-0 rotate-3 bg-white/80" />

                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={face ? face.idMeal : 'back'}
                        initial={{ rotateY: 90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={{ rotateY: -90, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className={CARD}
                    >
                        {face ? (
                            <>
                                <h2 className="line-clamp-2 flex min-h-16 items-end justify-center border-b-2 border-destructive px-1 pb-2.5 font-heading text-xl leading-tight">
                                    {face.strMeal}
                                </h2>
                                <img
                                    src={face.strMealThumb}
                                    alt={face.strMeal}
                                    className="mt-3 min-h-0 w-full flex-1 object-cover"
                                />
                                <p className="py-3 text-sm text-muted-foreground">
                                    {[
                                        face.strCategory,
                                        face.strArea,
                                        `${extractIngredients(face).length} ingredients`,
                                    ]
                                        .filter(Boolean)
                                        .join(' · ')}
                                </p>
                                <div className="flex justify-between gap-2 px-1 pb-1">
                                    <Button
                                        variant="outline"
                                        aria-pressed={isSaved}
                                        onClick={() => toggleSave(face.idMeal)}
                                        className={cn(
                                            'h-9 rounded-full border-destructive px-4',
                                            isSaved
                                                ? 'bg-destructive text-white hover:bg-destructive/90 hover:text-white aria-pressed:bg-destructive aria-pressed:text-white'
                                                : 'text-destructive hover:bg-destructive hover:text-white'
                                        )}
                                    >
                                        <Heart className={cn(isSaved && 'fill-current')} aria-hidden="true" />
                                        {isSaved ? 'Saved' : 'Save'}
                                    </Button>
                                    <Link
                                        to={`/meal/${face.idMeal}`}
                                        className={cn(buttonVariants(), 'h-9 rounded-full px-4')}
                                    >
                                        Details
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <div className="m-1.5 grid flex-1 place-items-center bg-primary p-6 text-white">
                                {isError ? (
                                    <div role="alert" className="space-y-2">
                                        <p className="font-heading text-2xl">Couldn&apos;t draw a card</p>
                                        <p className="text-sm text-enamel-tint">{error.message}</p>
                                    </div>
                                ) : offline ? (
                                    <p role="alert">You appear to be offline.</p>
                                ) : shuffling ? (
                                    <div role="status" className="grid justify-items-center gap-3">
                                        <LoaderCircle className="size-12 animate-spin" aria-hidden="true" />
                                        <span className="font-heading text-xl">Shuffling…</span>
                                    </div>
                                ) : (
                                    <span className="grid size-28 place-items-center rounded-full border-2 border-white outline-1 outline-offset-8 outline-white/60">
                                        <Utensils className="size-12" aria-hidden="true" />
                                    </span>
                                )}
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            <p aria-live="polite" className="sr-only">
                {face ? `You drew ${face.strMeal}` : ''}
            </p>

            <Button
                onClick={() => void refetch()}
                disabled={shuffling}
                className="mt-8 h-12 rounded-full bg-white px-8 text-base font-semibold text-primary hover:bg-enamel-tint"
            >
                {isError ? 'Try again' : meal ? 'Draw another' : 'Draw a card'}
            </Button>
        </section>
    );
}
