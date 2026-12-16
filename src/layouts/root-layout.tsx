import { Outlet } from 'react-router';
import { Header } from '../components/header/header';

export function RootLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
