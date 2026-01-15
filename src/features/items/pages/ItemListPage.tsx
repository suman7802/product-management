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

            <ul className="divide-y rounded-md border">
                {data?.map((item: Item) => (
                    <li key={item.id} className="flex items-center justify-between p-4">
                        <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.category}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};
