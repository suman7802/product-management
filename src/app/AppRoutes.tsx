import { Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "@/routes/routes.constants";
import { ItemListPage } from "@/features/items";
import { ItemListSkeleton } from "@/features/items/components/ItemListSkeleton";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={ROUTES.ITEMS} replace />} />
      {/* Item routes will be registered here in Phase 2 */}

      <Route path={ROUTES.ITEMS} element={<ItemListPage />} />
      <Route path={ROUTES.ITEM_NEW} element={<ItemListSkeleton />} />
    </Routes>
  );
};
