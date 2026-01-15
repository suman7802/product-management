import { Skeleton } from '@/components/feedback/Skeleton';

export const ItemListSkeleton = () => {
    return (
        <div className="space-y-4">
            <Skeleton className="h-8 w-32" />

            <div className="space-y-2">
                {Array.from({ length: 7 }).map((_, i) => (
                    <Skeleton key={i} className="h-14 w-full" />
                ))}
            </div>
        </div>
    );
};
