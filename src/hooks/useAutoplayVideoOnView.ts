import { useEffect, type RefObject } from 'react';

interface UseAutoplayVideoOptions {
  videoRef: RefObject<HTMLVideoElement | null>;
  containerRef: RefObject<HTMLElement | null>;
  /** Change this when the video element/source is replaced, so the observer reattaches. */
  sourceKey?: string;
}

// Autoplays the video only when its container comes into view.
const useAutoplayVideoOnView = ({
  videoRef,
  containerRef,
  sourceKey,
}: UseAutoplayVideoOptions) => {
  useEffect(() => {
    const videoEl = videoRef.current;
    const containerEl = containerRef.current;
    if (!containerEl || !videoEl) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let hasStarted = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!hasStarted) {
          if (entry.isIntersecting) {
            hasStarted = true;
            videoEl.play().catch((err) => {
              if (err.name !== 'AbortError') {
                console.warn(
                  'Nextron presentation video autoplay failed: ',
                  err,
                );
              }
            });
          } else {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(containerEl);

    return () => {
      observer.disconnect();
    };
  }, [videoRef, containerRef, sourceKey]);
};

export default useAutoplayVideoOnView;
