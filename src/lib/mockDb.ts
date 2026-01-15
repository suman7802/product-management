import data from '@/data/products.json';
import type { Item } from '@/features/items/types/item.types';

let db: Item[] = data;

export const mockDb = {
    getAll(): Item[] {
        return db;
    },

    getById(id: number): Item | undefined {
        return db.find((item) => item.id === id);
    },

    create(item: Item): void {
        db.push(item);
    },

    update(id: number, updated: Item): void {
        db = db.map((item) => (item.id === id ? updated : item));
    },

    delete(id: number): void {
        db = db.filter((item) => item.id !== id);
    },
};
