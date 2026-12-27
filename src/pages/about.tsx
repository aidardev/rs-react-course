import { Info } from '@/components/info/info';

export function AboutPage() {
  return (
    <Info title="About Minishop">
      <p>Browse the catalog, compare prices, and add your favorites to the cart.</p>
      <p>
        Built by{' '}
        <a href="https://github.com/aidardev" target="_blank" rel="noopener noreferrer">
          aidardev
        </a>{' '}
        for the{' '}
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          RS School React course
        </a>
        .
      </p>
      <p>
        Product data and photos from{' '}
        <a href="https://fakestoreapi.com/" target="_blank" rel="noopener noreferrer">
          Fake Store API
        </a>
        .
      </p>
    </Info>
  );
}
