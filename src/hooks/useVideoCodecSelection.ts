import { useEffect, useState } from 'react';

/**
 * Selects the highest-priority codec that can be decoded smoothly using a
 * hardware-accelerated decoder (powerEfficient), checking AV1 → HEVC → H.264.
 * Falls back to a smooth software decoder, then to any supported codec, and
 * finally to canPlayType() when Media Capabilities is unavailable.
 */

export interface VideoVariants {
  av1: VideoProperties;
  hevc: VideoProperties;
  h264: VideoProperties;
}

export interface VideoProperties {
  src: string;
  type: string;
  /**
   * Size/frame rate/bitrate of the encoded file. For stacked-alpha videos these
   * are the stacked dimensions (double height), since that is what the decoder
   * actually processes.
   */
  width: number;
  height: number;
  bitrate: number;
  framerate: number;
}

export interface VideoCodecSelection {
  variant: VideoProperties;
  hardwareAccelerated: boolean;
}

interface DecodingInfo {
  supported: boolean;
  smooth: boolean;
  powerEfficient: boolean;
}

const hasMediaCapabilities = () =>
  typeof navigator !== 'undefined' &&
  'mediaCapabilities' in navigator &&
  typeof navigator.mediaCapabilities?.decodingInfo === 'function';

const getDecodingInfo = async (
  variant: VideoProperties,
): Promise<DecodingInfo | null> => {
  try {
    return await navigator.mediaCapabilities.decodingInfo({
      type: 'file',
      video: {
        width: variant.width,
        height: variant.height,
        bitrate: variant.bitrate,
        contentType: variant.type,
        framerate: variant.framerate,
      },
    });
  } catch {
    return null;
  }
};

export const selectVideoVariant = async (
  variants: readonly VideoProperties[],
): Promise<VideoCodecSelection> => {
  if (hasMediaCapabilities()) {
    const results = await Promise.all(
      variants.map(async (variant) => ({
        variant,
        info: await getDecodingInfo(variant),
      })),
    );

    // Prefer a smooth, hardware-accelerated decoder, in priority order.
    const hardwareMatch = results.find(
      ({ info }) => info?.supported && info.smooth && info.powerEfficient,
    );
    if (hardwareMatch) {
      return { variant: hardwareMatch.variant, hardwareAccelerated: true };
    }

    // No hardware decoder available: use the best smooth software decoder.
    const smoothMatch = results.find(
      ({ info }) => info?.supported && info.smooth,
    );
    if (smoothMatch) {
      return { variant: smoothMatch.variant, hardwareAccelerated: false };
    }

    // Nothing reports smooth playback; pick the lightest supported fallback.
    const supported = results.filter(({ info }) => info?.supported);
    if (supported.length > 0) {
      return {
        variant: supported[supported.length - 1].variant,
        hardwareAccelerated: false,
      };
    }
  }

  // Fallback for browsers without the Media Capabilities API.
  if (typeof document !== 'undefined') {
    const video = document.createElement('video');
    const supported = variants.find(
      (variant) => video.canPlayType(variant.type) !== '',
    );
    if (supported) {
      return { variant: supported, hardwareAccelerated: false };
    }
  }

  return { variant: variants[0], hardwareAccelerated: false };
};

const useVideoCodecSelection = (
  variants: VideoVariants,
): VideoCodecSelection | null => {
  const [selection, setSelection] = useState<VideoCodecSelection | null>(null);

  useEffect(() => {
    let active = true;

    const variantsArray = [variants.av1, variants.hevc, variants.h264];
    selectVideoVariant(variantsArray).then((result) => {
      if (active) setSelection(result);
    });

    return () => {
      active = false;
    };
  }, [variants]);

  return selection;
};

export default useVideoCodecSelection;
