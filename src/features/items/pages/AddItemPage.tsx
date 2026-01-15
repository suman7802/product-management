import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { ItemForm } from '../components/ItemForm';
import { type ItemFormData } from '../schemas/item.schema';
import { useCreateItem } from '../hooks/useCreateItem';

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

    return (
        <div className="container mx-auto py-10">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Add New Item</h1>
                <ItemForm onSubmit={handleSubmit} isSubmitting={isPending} />
            </div>
        </div>
    );
};
