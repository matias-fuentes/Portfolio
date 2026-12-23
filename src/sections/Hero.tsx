import './Hero.scss';
import { RefObject } from 'react';
import {
  PrimaryButton,
  SecondaryButton,
} from '../components/MUICustomComponents';
import SlideUp from '../components/SlideUp';
import heroImage from '../assets/hero/hero_image.webp';
import HeroBgImage from '../assets/hero/hero_bg.svg?react';

interface HeroProps {
  logoImage: string;
  heroRef: RefObject<HTMLDivElement | null>;
  imageWrapperRef: RefObject<HTMLDivElement | null>;
}

const Hero = ({ logoImage, heroRef, imageWrapperRef }: HeroProps) => {
  const handleLogoClick = () => {
    window.location.reload();
  };

  return (
    <section className="heroWrapper" ref={heroRef}>
      <header className="header">
        <SlideUp>
          <img
            src={logoImage}
            alt="Wolf logo"
            onClick={handleLogoClick}
            className="header__logo"
          />
        </SlideUp>
        <div className="headerContent">
          <SlideUp>
            <h2 className="header__title">MATÍAS FUENTES</h2>
          </SlideUp>
          <SlideUp delay={1}>
            <p className="header__subtitle text-muted">SOFTWARE ENGINEER</p>
          </SlideUp>
        </div>
      </header>
      <div className="hero">
        <div className="heroContent">
          <SlideUp>
            <h1>Where thoughtful software systems meets clean, modern code</h1>
          </SlideUp>
          <SlideUp delay={1}>
            <h3 className="text-muted">
              Over the past 8 years, I’ve operated at the intersection of robust
              system architecture and thoughtful product engineering, partnering
              with ambitious teams to turn complex technical challenges into
              scalable, reliable digital solutions.
            </h3>
          </SlideUp>
          <div className="heroBtnContainer">
            <SlideUp delay={2}>
              <PrimaryButton href="#work-experience">
                View my work
              </PrimaryButton>
            </SlideUp>
            <SlideUp delay={3}>
              <SecondaryButton href="#about-me">More about me</SecondaryButton>
            </SlideUp>
          </div>
        </div>
      </div>
      <div className="heroBgImageWrapper">
        <SlideUp>
          <HeroBgImage className="heroBgImageWrapper__image" />
        </SlideUp>
      </div>
      <div ref={imageWrapperRef} className="heroImageWrapper">
        <SlideUp>
          <img
            alt="Matías"
            src={heroImage}
            className="heroImageWrapper__image"
          />
        </SlideUp>
      </div>
    </section>
  );
};

export default Hero;
