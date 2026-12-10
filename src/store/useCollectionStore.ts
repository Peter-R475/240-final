import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CollectionStore {
    savedIds: string[];
    toggleSave: (id: string) => void;
    isSaved: (id: string) => boolean;
    clearCollection: () => void;
}

export const useCollectionStore = create<CollectionStore>()(
    persist(
        (set, get) => ({
            savedIds: [],
            toggleSave: (id) =>
                set((state) => ({
                    savedIds: state.savedIds.includes(id)
                        ? state.savedIds.filter((item) => item !== id)
                        : [...state.savedIds, id],
                })),
            isSaved: (id) => get().savedIds.includes(id),
            clearCollection: () => set({ savedIds: [] }),
        }),
        {
            name: 'themealdb-collection-storage',
        }
    )
);