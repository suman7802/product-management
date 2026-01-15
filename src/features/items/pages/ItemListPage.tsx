import { ItemCard } from '../components/ItemCard';
import { ItemListSkeleton } from '../components/ItemListSkeleton';
import { useItems } from '../hooks/useItems';
import type { Item } from '../types/item.types';

/**
 * Route-level page
 * - No business logic
 * - No data mutation
 * - Errors bubble to ErrorBoundary
 */
export const ItemListPage = () => {
    const { data, isLoading, error } = useItems();

    if (isLoading) {
        return <ItemListSkeleton />;
    }

    if (error) {
        throw error;
    }

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-semibold">Items</h1>

            {data?.map((item: Item) => (
                <ItemCard key={item.id} item={item} />
            ))}
        </div>
    );
};
