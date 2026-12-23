import useVideoCodecSelection, {
  VideoVariants,
} from '../hooks/useVideoCodecSelection';
import useAutoplayVideoOnView from '../hooks/useAutoplayVideoOnView';
import { useEffect, useRef, type CSSProperties, type RefObject } from 'react';

export interface StackedAlphaVideoSource {
  src: string;
  type: string;
}

interface StackedAlphaVideoProps {
  loop?: boolean;
  muted?: boolean;
  autoPlay?: boolean;
  className?: string;
  /** Aspect ratio of the VISIBLE (unstacked) video, e.g. "16 / 9" or "1 / 1" */
  aspectRatio: string;
  style?: CSSProperties;
  playsInline?: boolean;
  premultipliedAlpha?: boolean;
  /** Explicit source list; overrides av1Src/hevcSrc/h264Src (e.g. the selected codec). */
  sources: VideoVariants;
  /** Optional ref to control play()/pause() on the underlying <video> */
  containerRef: RefObject<HTMLDivElement | null>;
}

export function StackedAlphaVideo({
  sources,
  aspectRatio,
  premultipliedAlpha = false,
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  className,
  style,
  containerRef,
}: StackedAlphaVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const codecSelection = useVideoCodecSelection(sources);
  const selectedVariant = codecSelection?.variant;

  useEffect(() => {
    // Load client-side only so customElements.define() doesn't crash SSR
    import('stacked-alpha-video');
  }, []);

  useAutoplayVideoOnView({
    videoRef,
    containerRef,
    sourceKey: selectedVariant?.type ?? 'pending',
  });

  if (!selectedVariant) {
    return <div aria-hidden="true" style={{ width: '100%', aspectRatio }} />;
  }

  return (
    <stacked-alpha-video
      className={className}
      style={{ aspectRatio, ...style }}
      premultipliedalpha={premultipliedAlpha ? '' : undefined}
    >
      <video
        loop={loop}
        muted={muted}
        ref={videoRef}
        autoPlay={autoPlay}
        playsInline={playsInline}
      >
        <source
          key={selectedVariant.src}
          src={selectedVariant.src}
          type={selectedVariant.type}
        />
      </video>
    </stacked-alpha-video>
  );
}
