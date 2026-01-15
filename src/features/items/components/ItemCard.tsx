import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Item } from '../types/item.types';

type ItemCardProps = {
    item: Item;
};

export const ItemCard = ({ item }: ItemCardProps) => {
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.category}</CardDescription>
            </CardHeader>
            <CardContent>{/* Todo: You can add more item details here if needed */}</CardContent>
        </Card>
    );
};
