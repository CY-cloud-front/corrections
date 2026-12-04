import { css } from 'lit';

// Each shadow DOM starts empty: the pages share these base styles
export const pageStyles = css`
  :host {
    display: block;
  }

  h1 {
    margin: 0 0 1.5rem;
  }

  a {
    color: var(--accent);
  }
`;
