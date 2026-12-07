import React, { useState, useEffect } from "react";
import CTAButton1 from "../../components/button/CTAButton1";
import CTAButton2 from "../../components/button/CTAButton2";
import siteConfig from "../../config/siteConfig";

const Hero = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 450);
  };

  // Throttle
  let ticking = false;
  const throttledScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', throttledScroll, { passive: true });
  return () => window.removeEventListener('scroll', throttledScroll);
}, []);

  return (
    <>
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <video
          key={siteConfig.HERO_VIDEOS[activeVideoIndex]}
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={siteConfig.HERO_VIDEOS[activeVideoIndex]}
          autoPlay
          muted
          playsInline
          preload="metadata"
          onEnded={() =>
            setActiveVideoIndex(
              (currentIndex) => (currentIndex + 1) % siteConfig.HERO_VIDEOS.length
            )
          }
        />

        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black/70 via-black/40 to-transparent z-10"></div>

        {/* Hero İçeriği */}
        <div className="relative z-10 text-center px-4 md:px-0 animate-fadeIn">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            {siteConfig.SITE_NAME} <span className="text-yellow-400">{siteConfig.HERO_HIGHLIGHT}</span>
          </h1>
          <p className="text-lg md:text-2xl mb-8 drop-shadow-md">
            {siteConfig.SITE_DESCRIPTION_2}
          </p>



          {/* CTA Butonlar */}
          <div className="flex justify-center mt-10 space-x-4">
            <CTAButton2 className ="cursor-pointer"
              isFixed={false}
              href={siteConfig.CTA2URL}
            >
              {siteConfig.CTA2TEXT}
            </CTAButton2>
            <CTAButton1 className ="cursor-pointer"
              isFixed={false}
              href={siteConfig.CTAURL}
            >
              {siteConfig.CTATEXT}
            </CTAButton1>
          </div>
        </div>


      </section>

      {/* Aşağı Kaydırınca Görünür */}
      {isScrolled && (
        <div className="fixed bottom-6 left-4 right-4 flex justify-between z-50 md:left-6 md:right-6">
          <CTAButton2 className ="cursor-pointer"
            isFixed={true}
            href={siteConfig.CTA2URL}
          >
            {siteConfig.CTA2TEXT}
          </CTAButton2>
          <CTAButton1 className ="cursor-pointer"
            isFixed={true}
            href={siteConfig.CTAURL}
          >
            {siteConfig.CTATEXT}
          </CTAButton1>
        </div>
      )}
    </>
  );
};

export default Hero;