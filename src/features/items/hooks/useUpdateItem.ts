import { useMutation, useQueryClient } from '@tanstack/react-query';
import { itemApi } from '../api/item.api';
import { itemKeys } from '../api/item.queryKeys';
import type { EditFormData } from '../schemas/item.schema';

export const useUpdateItem = (id: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (item: EditFormData) => {
            const newItem = {
                ...item,
                id: Number(id),
                updatedAt: String(new Date()),
            };

            return itemApi.updateItem(id, newItem);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: itemKeys.item(id) });
        },
    });
};
