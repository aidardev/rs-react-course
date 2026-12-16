import { Route, Routes } from 'react-router';
import { HomePage } from '../pages/home';
import { AboutPage } from '../pages/about';
import { RootLayout } from '../layouts/root-layout';
import { NotFoundPage } from '../pages/404';
import { CharacterDetailsPage } from '../pages/character';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />}>
          <Route path="character/:id" element={<CharacterDetailsPage />} />
        </Route>
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
