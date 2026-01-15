import type { ReactNode } from 'react';
import { ItemsProvider } from '@/features/items/context';

import { ErrorBoundaryProvider } from './ErrorBoundaryProvider';
import { QueryProvider } from './QueryProvider';

type Props = {
    children: ReactNode;
};

export const AppProviders = ({ children }: Props) => {
    return (
        <ErrorBoundaryProvider>
            <QueryProvider>
                <ItemsProvider>{children}</ItemsProvider>
            </QueryProvider>
        </ErrorBoundaryProvider>
    );
};
