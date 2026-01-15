import { delay } from '@/lib/delay';
import { mockDb } from '@/lib/mockDb';
import { type Item } from '../types/item.types';

export const itemApi = {
    async getItems(): Promise<Item[]> {
        await delay();
        return mockDb.getAll();
    },

    async getItem(id: number): Promise<Item> {
        await delay();
        const item = mockDb.getById(id);
        if (!item) throw new Error('Item not found');
        return item;
    },

    async createItem(item: Item) {
        await delay();
        mockDb.create(item);
    },

    async updateItem(id: number, item: Item) {
        await delay();
        mockDb.update(id, item);
    },

    async deleteItem(id: number) {
        await delay();
        mockDb.delete(id);
    },
};
