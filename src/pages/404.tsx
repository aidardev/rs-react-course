import { Link } from 'react-router';

import { Info } from '@/components/info/info';

export function NotFoundPage() {
  return (
    <Info title="404">
      <p>Page not found.</p>
      <Link to="/">Back to shop</Link>
    </Info>
  );
}
