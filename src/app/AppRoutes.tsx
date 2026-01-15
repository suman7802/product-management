import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '@/routes/routes.constants';
import { ItemListPage } from '@/features/items';
import MainLayout from '@/components/layout/mainLayout';
import { ItemDetailPage } from '@/features/items/pages/ItemDetailPage';
import { NotFoundPage } from '@/features/misc/pages/NotFoundPage';

export const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Navigate to={ROUTES.ITEMS} replace />} />
                <Route path={ROUTES.ITEMS} element={<ItemListPage />} />
                <Route path={ROUTES.ITEM_DETAIL} element={<ItemDetailPage />} />

                {/*Not found*/}
                <Route path={'*'} element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
};
