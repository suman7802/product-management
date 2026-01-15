import { useQuery } from '@tanstack/react-query';
import { itemApi } from '../api/item.api';
import { itemKeys } from '../api/item.queryKeys';

export const useItems = () =>
    useQuery({
        queryKey: itemKeys.all,
        queryFn: itemApi.getItems,
    });
