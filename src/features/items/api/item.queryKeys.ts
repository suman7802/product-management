export const itemKeys = {
    all: ['items'] as const,
    detail: (id: number) => [...itemKeys.all, id] as const,
};
