export const ROUTES = {
    ITEMS: '/items',
    ITEM_DETAIL: (id: string) => `/items/${id}`,
    ITEM_NEW: '/items/new',
    ITEM_EDIT: (id: string) => `/items/${id}/edit`,
} as const;

export const NAV_ROUTES = [
    { name: 'Items', path: '/items' },
    { name: 'New Item', path: '/items/new' },
] as const;
