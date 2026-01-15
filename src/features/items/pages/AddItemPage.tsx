import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { ItemForm } from '../components/ItemForm';
import { useCreateItem } from '../hooks/useCreateItem';
import { itemSchema, type ItemFormData } from '../schemas/item.schema';

export const AddItemPage = () => {
    const { mutate: createItem, isPending } = useCreateItem();
    const navigate = useNavigate();

    const handleSubmit = async (data: ItemFormData) => {
        createItem(data, {
            onSuccess: () => {
                toast.success(`Item created successfully.`);
                navigate('/items');
            },
            onError: (error) => {
                console.error(error);
                toast.error(`Failed to create item. Please try again.`);
            },
        });
    };

    const form = useForm<ItemFormData>({
        resolver: zodResolver(itemSchema),
        defaultValues: {
            name: '',
            category: '',
            price: 0,
            description: '',
            imageUrl: '',
            stock: 0,
        },
    });

    return (
        <div className="container mx-auto py-10">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Add New Item</h1>
                <ItemForm form={form} onSubmit={handleSubmit} isSubmitting={isPending} />
            </div>
        </div>
    );
};
