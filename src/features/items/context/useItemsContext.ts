import { useContext } from 'react';
import { ItemsContext } from './ItemsContext';

export const useItemsContext = () => {
    const ctx = useContext(ItemsContext);
    if (!ctx) {
        throw new Error('useItemsContext must be used inside ItemsProvider');
    }
    return ctx;
};
