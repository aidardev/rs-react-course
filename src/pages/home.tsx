import { Link, Outlet } from 'react-router';

export function HomePage() {
  return (
    <>
      <h1>home</h1>
      <Link to="/about">Open about page</Link>
      <Link to="/character/1">Open detail</Link>
      <Outlet />
    </>
  );
}
