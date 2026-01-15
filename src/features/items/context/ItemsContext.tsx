import { createContext } from 'react';

type ItemsContextValue = {
    featureName: 'items';
};

export const ItemsContext = createContext<ItemsContextValue | null>(null);
