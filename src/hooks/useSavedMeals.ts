import { useQueries } from '@tanstack/react-query';
import type { MealDetail, MealResponse } from '../types/meal';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Mirrors useMealDetail in useMeals.ts (same query key, result and staleTime), so
// Detail and Collection share one cache entry per meal. Merge the two fetchers later.
async function fetchMeal(id: string): Promise<MealDetail> {
    const res = await fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to load meal`);
    const data: MealResponse = await res.json();
    const meal = data.meals?.[0];
    if (!meal) throw new Error('Meal not found');
    return meal;
}

export function useSavedMeals(ids: string[]) {
    return useQueries({
        queries: ids.map((id) => ({
            queryKey: ['meal', id],
            queryFn: () => fetchMeal(id),
            staleTime: 1000 * 60 * 10,
        })),
    });
}
