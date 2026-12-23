import { useLayoutEffect, type RefObject } from 'react';

interface UseFitTextOptions {
  // Media query where the element should use its stylesheet font-size instead of fitting.
  desktopMediaQuery?: string;
  minFontSizeRem?: number;
  maxFontSizeRem?: number;
}

// Fits an element's text to its parent's width below the given breakpoint.
// clamp()/cqi can only approximate a text width, so measure the actual glyphs.
// useLayoutEffect applies the fitted size before the browser paints.
const useFitText = (
  elementRef: RefObject<HTMLElement | null>,
  {
    maxFontSizeRem = 2,
    minFontSizeRem = 0.85,
    desktopMediaQuery = '(width >= 1024px)',
  }: UseFitTextOptions = {},
) => {
  useLayoutEffect(() => {
    const element = elementRef.current;
    const container = element?.parentElement;
    if (!element || !container) return;

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const desktopQuery = window.matchMedia(desktopMediaQuery);
    if (!context) return;

    const rootFontSize =
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const minFontSize = minFontSizeRem * rootFontSize;
    const maxFontSize = maxFontSizeRem * rootFontSize;
    const referenceFontSize = 100;
    const text = (element.textContent ?? '').trim().replace(/\s+/g, ' ');

    const fitText = () => {
      if (!element.isConnected) return;

      // Desktop keeps the fixed size defined in the stylesheet.
      if (desktopQuery.matches) {
        element.style.fontSize = '';
        return;
      }

      const availableWidth = container.clientWidth;
      if (!availableWidth) return;

      const styles = getComputedStyle(element);
      context.font = `${styles.fontStyle} ${styles.fontWeight} ${referenceFontSize}px ${styles.fontFamily}`;

      const textWidth = context.measureText(text).width;
      if (!textWidth) return;

      const fittedFontSize = (availableWidth / textWidth) * referenceFontSize;
      const clampedFontSize = Math.min(
        maxFontSize,
        Math.max(minFontSize, fittedFontSize),
      );
      element.style.fontSize = `${clampedFontSize}px`;
    };

    fitText();

    const resizeObserver = new ResizeObserver(fitText);
    resizeObserver.observe(container);
    desktopQuery.addEventListener('change', fitText);
    document.fonts?.ready.then(fitText);

    return () => {
      resizeObserver.disconnect();
      desktopQuery.removeEventListener('change', fitText);
      element.style.fontSize = '';
    };
  }, [elementRef, desktopMediaQuery, minFontSizeRem, maxFontSizeRem]);
};

export default useFitText;
