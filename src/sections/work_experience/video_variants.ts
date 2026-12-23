import { VideoVariants } from '../../hooks/useVideoCodecSelection';
import nextronPresentationPC from '../../assets/work_experience/nextron_presentation/nextron_presentation_av1.mp4';
import nextronPresentationApple from '../../assets/work_experience/nextron_presentation/nextron_presentation_hevc.mp4';
import nextronPresentationMobile from '../../assets/work_experience/nextron_presentation/nextron_presentation_h264.mp4';

// Priority order for hardware-accelerated decoding: AV1 → HEVC → H.264.
const VIDEO_VARIANTS: VideoVariants = {
  av1: {
    width: 1920,
    height: 2160,
    framerate: 60,
    bitrate: 1600282,
    src: nextronPresentationPC,
    type: 'video/mp4; codecs=av01.0.12M.08',
  },
  hevc: {
    width: 1920,
    height: 2160,
    framerate: 60,
    bitrate: 1971927,
    src: nextronPresentationApple,
    type: 'video/mp4; codecs=hvc1.1.6.H150.b0',
  },
  h264: {
    width: 1280,
    height: 1440,
    framerate: 30,
    bitrate: 1031200,
    src: nextronPresentationMobile,
    type: 'video/mp4; codecs=avc1.640028',
  },
};

export default VIDEO_VARIANTS;
