import { Info } from '@/components/info/info';

export function AboutPage() {
  return (
    <Info title="About Minishop">
      <p>Browse the catalog, compare prices, and add your favorites to the cart.</p>
      <p>
        Built by <a href="https://github.com/aidardev">aidardev</a> for the{' '}
        <a href="https://rs.school/courses/reactjs">RS School React course</a>.
      </p>
      <p>
        Product data and photos from <a href="https://fakestoreapi.com/">Fake Store API</a>.
      </p>
    </Info>
  );
}
