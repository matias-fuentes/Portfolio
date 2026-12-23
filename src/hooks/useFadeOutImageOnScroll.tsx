import { useEffect } from 'react';

interface UseFadeOutImageOnScrollProps {
  heroRef: React.RefObject<HTMLDivElement | null>;
  imageWrapperRef: React.RefObject<HTMLDivElement | null>;
}

// Intersection Observer hook to fade out the hero image as the user scrolls down.
const useFadeOutImageOnScroll = ({
  heroRef,
  imageWrapperRef,
}: UseFadeOutImageOnScrollProps) => {
  useEffect(() => {
    const heroEl = heroRef.current;
    const imgWrapEl = imageWrapperRef.current;

    if (!heroEl || !imgWrapEl) return;

    // Create 50 threshold steps between 0.0 and 1.0 (0.02 increments)
    const thresholds = Array.from({ length: 50 }, (_, i) => i / 50);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (imgWrapEl) {
          const imageDoesntFitOnWindow =
            imgWrapEl.clientWidth > window.innerWidth ||
            imgWrapEl.clientHeight > window.innerHeight;

          const distanceFromImageToTopOfViewport =
            imgWrapEl.getBoundingClientRect().top;
          const distanceFromViewportToTopOfWebsite = window.scrollY;
          const distanceFromImageToTopOfWebsite =
            distanceFromImageToTopOfViewport +
            distanceFromViewportToTopOfWebsite;
          const didntScrollPastTheImage =
            distanceFromViewportToTopOfWebsite <
            distanceFromImageToTopOfWebsite;

          const noFadeOut = imageDoesntFitOnWindow || didntScrollPastTheImage;

          if (noFadeOut) {
            imgWrapEl.style.opacity = '1';
          } else {
            // entry.intersectionRatio goes from 1.0 (fully in view) to 0.0 (fully scrolled out)
            imgWrapEl.style.opacity = entry.intersectionRatio.toString();
          }
        }
      },
      {
        threshold: thresholds,
      },
    );

    observer.observe(heroEl);

    return () => {
      observer.disconnect();
    };
  }, [heroRef, imageWrapperRef]);
};

export default useFadeOutImageOnScroll;
