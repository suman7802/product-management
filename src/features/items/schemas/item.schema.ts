import { z } from 'zod';

export const itemSchema = z.object({
    name: z.string().min(1, 'Name is required').max(100),
    category: z.string().min(1, 'Category is required').max(50),
    price: z.number().positive('Price must be positive').min(0.01, 'Price must be at least 0.01'),
    description: z.string().min(1, 'Description is required').max(500),
    imageUrl: z.string().url('Invalid URL').max(200),
    stock: z.number().int('Stock must be an integer').nonnegative('Stock must be non-negative'),
});

export type ItemFormData = z.infer<typeof itemSchema>;

export const editItemSchema = z.object({
    name: z.string().min(1, 'Name is required').max(100),
    category: z.string().min(1, 'Category is required').max(50),
    price: z.number().positive('Price must be positive').min(0.01, 'Price must be at least 0.01'),
    description: z.string().min(1, 'Description is required').max(500),
    imageUrl: z.string().url('Invalid URL').max(200),
    stock: z.number().int('Stock must be an integer').nonnegative('Stock must be non-negative'),
    createdAt: z.string(),
});

export type EditFormData = z.infer<typeof editItemSchema>;

export interface EditFormDataWithId extends EditFormData {
    id: number;
    updatedAt: string;
}
