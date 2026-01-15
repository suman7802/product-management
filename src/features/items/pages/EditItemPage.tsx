import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useUpdateItem } from '../hooks/useUpdateItem';
import { useItem } from '../hooks/useItem';
import { Button } from '@/components/ui/button';
import { editItemSchema, type EditFormData } from '../schemas/item.schema';
import { useEffect } from 'react';
import { EditItemForm } from '../components/EditItemForm';
import { EditItemFormSkeleton } from '../components/EditItemFormSkeleton';

export const EditItemPage = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const itemId = Number(id);

    const { data: item, isLoading, error } = useItem(itemId);
    const { mutate, isPending } = useUpdateItem(itemId);

    const form = useForm<EditFormData>({
        resolver: zodResolver(editItemSchema),
        defaultValues: {
            name: '',
            category: '',
            price: 0,
            description: '',
            imageUrl: '',
            stock: 0,
        },
    });

    // Populate form AFTER data loads
    useEffect(() => {
        if (item) {
            form.reset({
                name: item.name,
                category: item.category,
                price: item.price,
                description: item.description,
                imageUrl: item.imageUrl,
                stock: item.stock,
                createdAt: item.createdAt,
            });
        }
    }, [item, form]);

    if (isLoading) return <EditItemFormSkeleton />;

    if (error || !item) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-2xl font-bold mb-4">Item Not Found</h1>
                <Button onClick={() => navigate(-1)}>Back</Button>
            </div>
        );
    }

    const handleSubmit = (data: EditFormData) => {
        mutate(
            { ...data },
            {
                onSuccess: () => {
                    toast.success('Item updated successfully');
                    navigate('/items');
                },
                onError: () => {
                    toast.error('Failed to update item');
                },
            }
        );
    };

    return (
        <div className="container mx-auto py-10">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Edit Item</h1>
                <EditItemForm form={form} onSubmit={handleSubmit} isSubmitting={isPending} />
            </div>
        </div>
    );
};
