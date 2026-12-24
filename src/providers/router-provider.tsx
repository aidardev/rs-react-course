import { Route, Routes } from 'react-router';

import { NotFoundPage } from '@/pages/404';
import { AboutPage } from '@/pages/about';
import { HomePage } from '@/pages/home';

import { RootLayout } from '../layouts/root-layout';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
