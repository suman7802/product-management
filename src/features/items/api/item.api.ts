import { delay } from '@/lib/delay';
import { mockDb } from '@/lib/mockDb';
import { type Item } from '../types/item.types';
import type { ItemFilters } from '../hooks/useItemFilters';
import type { EditFormDataWithId } from '../schemas/item.schema';

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    hasNext: boolean;
    hasPrev: boolean;
    totalPages: number;
}

export const itemApi = {
    async getItems(filters: ItemFilters): Promise<PaginatedResponse<Item>> {
        await delay();

        let items = mockDb.getAll();

        if (filters.query) {
            items = items.filter((item) => item.name.toLowerCase().includes(filters.query.toLowerCase()));
        }

        const total = items.length;
        const totalPages = Math.ceil(total / filters.limit);

        const start = (filters.page - 1) * filters.limit;
        const end = start + filters.limit;
        const paginatedItems = items.slice(start, end);

        return {
            items: paginatedItems,
            total,
            page: filters.page,
            limit: filters.limit,
            hasNext: filters.page < totalPages,
            hasPrev: filters.page > 1,
            totalPages,
        };
    },

    async getItem(id: number): Promise<Item> {
        await delay();
        const item = mockDb.getById(id);
        if (!item) throw new Error('Item not found');
        return item;
    },

    async createItem(item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) {
        await delay();

        const newItem = {
            ...item,
            id: Math.max(...mockDb.getAll().map((item) => item.id)) + 1,
            createdAt: String(new Date()),
            updatedAt: String(new Date()),
        };

        return mockDb.create(newItem);
    },

    async updateItem(id: number, item: EditFormDataWithId) {
        await delay();
        mockDb.update(id, item);
    },

    async deleteItem(id: number) {
        await delay();
        mockDb.delete(id);
    },
};
