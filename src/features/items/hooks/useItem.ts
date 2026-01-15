import { useQuery } from '@tanstack/react-query';
import { itemApi } from '../api/item.api';
import { itemKeys } from '../api/item.queryKeys';

export const useItem = (id: number) =>
    useQuery({
        queryKey: itemKeys.detail(id),
        queryFn: () => itemApi.getItem(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
