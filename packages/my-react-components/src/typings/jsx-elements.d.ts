import '../index.ts';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'my-button': any;
    }
  }
}
