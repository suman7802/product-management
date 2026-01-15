import { useSearchParams } from 'react-router-dom';
import { useItems } from './useItems';

export const useItemList = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get('query') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    const offset = (page - 1) * limit;

    const { data, isLoading, error } = useItems({ query, page, offset, limit });

    const handleSearch = (newQuery: string) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('query', newQuery);
        newSearchParams.set('page', '1');
        setSearchParams(newSearchParams);
    };

    const handlePageChange = (newPage: number) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('page', newPage.toString());
        setSearchParams(newSearchParams);
    };

    return {
        data,
        isLoading,
        error,
        searchQuery: query,
        currentPage: page,
        limit,
        handleSearch,
        handlePageChange,
    };
};
