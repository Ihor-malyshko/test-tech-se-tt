import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout/Layout';
import HomePage from '@/pages/HomePage/HomePage';
import CatalogPage from '@/pages/CatalogPage/CatalogPage';
import DetailsPage from '@/pages/DetailsPage/DetailsPage';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="catalog/:id" element={<DetailsPage />} />
      </Route>
    </Routes>
  );
}
