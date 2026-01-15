import { useQuery } from '@tanstack/react-query';
import { itemApi } from '../api/item.api';
import { itemKeys } from '../api/item.queryKeys';
import type { ItemFilters } from './useItemFilters';

export const useItems = (filters: ItemFilters) =>
    useQuery({
        queryKey: itemKeys.list(filters),
        queryFn: () => itemApi.getItems(filters),
        staleTime: 5 * 60 * 1000,
    });
