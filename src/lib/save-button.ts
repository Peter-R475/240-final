import { cn } from '@/lib/utils';

/** Tomato-red pill: outlined until the recipe is saved, filled after. */
export function saveButtonClass(isSaved: boolean) {
    return cn(
        'h-9 rounded-full border-destructive px-4',
        isSaved
            ? 'bg-destructive text-white hover:bg-destructive/90 hover:text-white aria-pressed:bg-destructive aria-pressed:text-white'
            : 'text-destructive hover:bg-destructive hover:text-white'
    );
}
