import styles from './icon.module.css';

export function IconSprite() {
  return (
    <svg className={styles.sprite} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <symbol id="moon" viewBox="0 0 24 24">
        <path d="M21 13.1A9.1 9.1 0 0 1 10.9 3 9.1 9.1 0 1 0 21 13.1Z" />
      </symbol>
      <symbol id="sun" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.6 4.6l1.8 1.8m11.2 11.2 1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
      </symbol>
      <symbol id="bag" viewBox="0 0 24 24">
        <path d="M5.9 7.3h12.2a1.6 1.6 0 0 1 1.6 1.5l1 10.2a2 2 0 0 1-2 2.3H5.3a2 2 0 0 1-2-2.3l1-10.2a1.6 1.6 0 0 1 1.6-1.5Z" />
        <path d="M8.5 10V6a3.5 3.5 0 1 1 7 0v4" />
      </symbol>
      <symbol id="plus" viewBox="0 0 24 24">
        <path d="M4 12h16M12 4v16" />
      </symbol>
      <symbol id="minus" viewBox="0 0 24 24">
        <path d="M4 12h16" />
      </symbol>
      <symbol id="check" viewBox="0 0 24 24">
        <path d="m4 12 5 5L20 6" />
      </symbol>
      <symbol id="close" viewBox="0 0 24 24">
        <path d="M5 5l14 14M5 19 19 5" />
      </symbol>
      <symbol id="trash" viewBox="0 0 24 24">
        <path d="M3 6h18M9 6V3h6v3M5.5 6l1 13.3A1.8 1.8 0 0 0 8.3 21h7.4a1.8 1.8 0 0 0 1.8-1.7l1-13.3M10 10v7m4-7v7" />
      </symbol>
    </svg>
  );
}

type IconProps = {
  name: 'moon' | 'sun' | 'bag' | 'plus' | 'minus' | 'check' | 'close' | 'trash';
  size?: 'small';
};

export function Icon({ name, size }: IconProps) {
  return (
    <svg className={styles.root} data-size={size} aria-hidden="true" focusable="false">
      <use href={'#' + name} />
    </svg>
  );
}
