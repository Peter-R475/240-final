
export interface MealDetail {
    idMeal: string;
    strMeal: string;
    strCategory: string;
    strArea: string;
    strInstructions: string;
    strMealThumb: string;
    strTags: string | null;
    strYoutube: string;
    strSource: string | null;
    [key: `strIngredient${number}`]: string | null | undefined;
    [key: `strMeasure${number}`]: string | null | undefined;
}

export interface MealResponse {
    meals: MealDetail[] | null;
}

export interface IngredientItem {
    ingredient: string;
    measure: string;
}

export function extractIngredients(meal: MealDetail): IngredientItem[] {
    const items: IngredientItem[] = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]?.trim();
        const measure = meal[`strMeasure${i}`]?.trim() ?? '';
        if (ingredient) {
            items.push({ ingredient, measure });
        }
    }
    return items;
}