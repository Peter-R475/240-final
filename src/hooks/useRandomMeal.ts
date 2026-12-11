import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { MealDetail, MealResponse } from '../types/meal';

const RANDOM_URL = 'https://www.themealdb.com/api/json/v1/1/random.php';
const QUERY_KEY = ['random-meal'];

async function fetchRandomMeal(): Promise<MealDetail> {
    const res = await fetch(RANDOM_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to draw a recipe`);
    const data: MealResponse = await res.json();
    const meal = data.meals?.[0];
    if (!meal) throw new Error('No recipe came back');
    return meal;
}

/** Fetches only when `refetch` is called; the drawn card stays until the next draw. */
export function useRandomMeal() {
    const queryClient = useQueryClient();

    return useQuery({
        queryKey: QUERY_KEY,
        queryFn: async () => {
            const previous = queryClient.getQueryData<MealDetail>(QUERY_KEY);
            let meal = await fetchRandomMeal();
            // One more try so the same card is unlikely to come up twice in a row.
            if (meal.idMeal === previous?.idMeal) meal = await fetchRandomMeal();
            // random.php returns the full recipe, so the Detail page can reuse it.
            queryClient.setQueryData(['meal', meal.idMeal], meal);
            return meal;
        },
        enabled: false,
        staleTime: Infinity,
    });
}
