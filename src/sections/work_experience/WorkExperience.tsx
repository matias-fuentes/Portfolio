import './WorkExperience.scss';
import { useRef } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { useMediaQuery } from '@mui/material';
import VIDEO_VARIANTS from './video_variants';
import SlideUp from '../../components/SlideUp';
import useFitText from '../../hooks/useFitText';
import { StackedAlphaVideo } from '../../components/StackedAlphaVideo';
import nextronDarkLogo from '../../assets/work_experience/nextron_systems_logo_dark.svg';
import nextronLightLogo from '../../assets/work_experience/nextron_systems_logo_light.svg';

const MIN_TITLE_FONT_SIZE_REM = 1;
const MAX_TITLE_FONT_SIZE_REM = 1.75;
const DESKTOP_MEDIA_QUERY = '(width >= 1024px)';

const WorkExperience = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  useFitText(titleRef, {
    desktopMediaQuery: DESKTOP_MEDIA_QUERY,
    minFontSizeRem: MIN_TITLE_FONT_SIZE_REM,
    maxFontSizeRem: MAX_TITLE_FONT_SIZE_REM,
  });

  const NextronDescription = () => (
    <SlideUp delay={1}>
      <p className="text-muted workExpNextronDescription">
        I built high-performance cybersecurity software designed to uncover
        advanced persistent threats, engineering rapid forensic scanning,
        automated compromise assessments, and cross-platform threat hunting for
        global enterprises. Precision cyber defense, built from the ground up.
      </p>
    </SlideUp>
  );

  return (
    <section id="work-experience" className="workExperience">
      <SlideUp>
        <h2 className="workExperience__title">Work Experience</h2>
      </SlideUp>
      <div className="workExpContainer">
        <div className="nextronPresentationLayer">
          <div ref={containerRef} className="nextronPresentation">
            <StackedAlphaVideo
              playsInline
              loop={false}
              autoPlay={false}
              aspectRatio="16 / 9"
              sources={VIDEO_VARIANTS}
              containerRef={containerRef}
            />
          </div>
        </div>
        <div className="workExpNextronContainer">
          <div className="workExpNextronSubContainer">
            <SlideUp>
              <img
                className="workExpNextronSubContainer__logo"
                src={prefersDarkMode ? nextronDarkLogo : nextronLightLogo}
              />
            </SlideUp>
            <SlideUp>
              <h1 ref={titleRef} className="workExpNextronSubContainer__title">
                Software Engineer at Nextron Systems
              </h1>
            </SlideUp>
            <div className="workExpNextronSubContainer__content">
              <NextronDescription />
              <SlideUp delay={2}>
                <div className="workExpNextronSubContainer__details">
                  <div className="workExpNextronSubContainer__location">
                    <MapPin size="1.25rem" />
                    <p>
                      Frankfurt<span> am Main</span>, Germany
                    </p>
                  </div>
                  <div className="workExpNextronSubContainer__duration">
                    <Clock size="1.25rem" />
                    August 2023 - February 2026
                  </div>
                  <div className="workExpNextronSubContainer__durationCompact">
                    <Clock size="1.25rem" />
                    AUG 2023 - FEB 2026
                  </div>
                </div>
              </SlideUp>
            </div>
          </div>
          <NextronDescription />
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
