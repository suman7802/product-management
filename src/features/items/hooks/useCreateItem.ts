import { useMutation, useQueryClient } from '@tanstack/react-query';
import { itemApi } from '../api/item.api';
import { itemKeys } from '../api/item.queryKeys';
import { type ItemFormData } from '../schemas/item.schema';

export const useCreateItem = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (item: ItemFormData) => itemApi.createItem(item),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: itemKeys.all });
        },
    });
};
