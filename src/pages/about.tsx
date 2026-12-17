import { Info } from '@/components/info/info';

export function AboutPage() {
  return (
    <Info title="About">
      <p>
        Find characters from Rick and Morty, see where they’re from and check how many episodes they
        appear in.
      </p>
      <p>
        Built by{' '}
        <strong>
          <a href="https://github.com/aidardev" target="_blank" rel="noopener noreferrer">
            aidardev
          </a>
        </strong>{' '}
        for the{' '}
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          RS School React course
        </a>
        .
      </p>
      <p>
        Character data and portraits from{' '}
        <a href="https://rickandmortyapi.com/" target="_blank" rel="noopener noreferrer">
          The Rick and Morty API
        </a>
        .
      </p>
    </Info>
  );
}
