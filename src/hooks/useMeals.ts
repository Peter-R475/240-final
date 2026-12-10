import { useQuery } from '@tanstack/react-query';
import type { MealDetail, MealResponse } from '../types/meal';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');

async function fetchMealsByEndpoint(url: string): Promise<MealDetail[]> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to load meals`);
    const data: MealResponse = await res.json();
    return data.meals ?? [];
}

export function useMeals(search = '') {
    const trimmedSearch = search.trim();

    return useQuery({
        queryKey: ['meals', trimmedSearch],
        queryFn: async (): Promise<MealDetail[]> => {
            if (trimmedSearch) {
                return fetchMealsByEndpoint(
                    `${BASE_URL}/search.php?s=${encodeURIComponent(trimmedSearch)}`
                );
            }

            const results = await Promise.all(
                ALPHABET.map((letter) =>
                    fetchMealsByEndpoint(`${BASE_URL}/search.php?f=${letter}`)
                )
            );

            const uniqueMeals = new Map<string, MealDetail>();
            for (const group of results) {
                for (const meal of group) {
                    uniqueMeals.set(meal.idMeal, meal);
                }
            }

            return Array.from(uniqueMeals.values());
        },
        staleTime: 1000 * 60 * 5,
    });
}

export function useMealDetail(id: string | undefined) {
    return useQuery({
        queryKey: ['meal', id],
        queryFn: async (): Promise<MealDetail> => {
            const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to load meal`);
            const data: MealResponse = await res.json();
            const meal = data.meals?.[0];
            if (!meal) throw new Error('Meal not found');
            return meal;
        },
        enabled: Boolean(id),
        staleTime: 1000 * 60 * 10,
    });
}