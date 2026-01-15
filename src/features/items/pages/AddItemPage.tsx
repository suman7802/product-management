import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { ItemForm } from '../components/ItemForm';
import { itemApi } from '../api/item.api';
import { type ItemFormData } from '../schemas/item.schema';

export const AddItemPage = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (data: ItemFormData) => {
        setIsSubmitting(true);
        try {
            await itemApi.createItem(data);
            toast.success(`Item created successfully.`);
            navigate('/items');
        } catch (error) {
            console.error(error);
            toast.error(`Failed to create item. Please try again.`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto py-10">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Add New Item</h1>
                <ItemForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
            </div>
        </div>
    );
};
