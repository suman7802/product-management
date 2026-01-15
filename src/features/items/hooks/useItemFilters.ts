import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

export interface ItemFilters {
    query: string;
    page: number;
    offset: number;
    limit: number;
}

const DEFAULT_FILTERS: ItemFilters = {
    query: '',
    offset: 0,
    page: 1,
    limit: 10,
};

export const useItemFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters = useMemo(() => {
        return {
            query: searchParams.get('query') || DEFAULT_FILTERS.query,
            page: Number(searchParams.get('page')) || DEFAULT_FILTERS.page,
            limit: Number(searchParams.get('limit')) || DEFAULT_FILTERS.limit,
            offset: Number(searchParams.get('offset')) || DEFAULT_FILTERS.offset,
        };
    }, [searchParams]);

    const updateFilters = useCallback(
        (updates: Partial<ItemFilters>) => {
            const newParams = new URLSearchParams(searchParams);

            Object.entries(updates).forEach(([key, value]) => {
                if (value === undefined || value === '' || value === DEFAULT_FILTERS[key as keyof ItemFilters]) {
                    newParams.delete(key);
                } else {
                    newParams.set(key, String(value));
                }
            });

            if (updates.query !== undefined && updates.query !== filters.query) {
                newParams.set('page', '1');
            }

            setSearchParams(newParams, { replace: true });
        },
        [searchParams, filters.query, setSearchParams]
    );

    const resetFilters = useCallback(() => {
        setSearchParams({}, { replace: true });
    }, [setSearchParams]);

    return {
        filters,
        updateFilters,
        resetFilters,
    };
};
