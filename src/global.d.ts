import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare module '*.css';
declare module '*.scss';
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'stacked-alpha-video': DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & {
          premultipliedalpha?: string;
        },
        HTMLElement
      >;
    }
  }
}

export {};
