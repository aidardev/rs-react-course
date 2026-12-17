import { Route, Routes } from 'react-router';
import { HomePage } from '../pages/home';
import { AboutPage } from '../pages/about';
import { RootLayout } from '../layouts/root-layout';
import { NotFoundPage } from '../pages/404';
import { Details } from '@/components/details/details';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />}>
          <Route path="character/:id" element={<Details />} />
        </Route>
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
