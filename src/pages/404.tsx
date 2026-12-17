import { Info } from '@/components/info/info';
import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <Info title="404">
      <p>Wrong dimension. This page doesn’t exist.</p>
      <Link to="/">Back to characters</Link>
    </Info>
  );
}
