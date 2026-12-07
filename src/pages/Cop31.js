import React, { useState, useRef, useEffect, useCallback } from "react";
import "./Cop31.css";
import siteConfig from "../config/siteConfig";
import Layout from "../layouts/Layout";
import patternImage from "../assets/images/desen.webp";
import tulipImage from "../assets/images/lale.webp";

const cop31ImageContext = require.context(
  "../assets/images/cop31",
  false,
  /\.webp$/i
);
const cop31Images = cop31ImageContext
  .keys()
  .sort((first, second) => first.localeCompare(second, undefined, { numeric: true }))
  .map(cop31ImageContext);

const Cop31 = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [previousImageIndex, setPreviousImageIndex] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const previousOverflow = useRef("");
  useEffect(() => () => { document.body.style.overflow = previousOverflow.current; }, []);
  const openGallery = () => { previousOverflow.current = document.body.style.overflow; dialogRef.current.showModal(); setIsGalleryOpen(true); document.body.style.overflow = "hidden"; };
  const closeGallery = () => dialogRef.current.close();
  const restorePage = () => { setIsGalleryOpen(false); document.body.style.overflow = previousOverflow.current; triggerRef.current?.focus(); };
  const imageCount = cop31Images.length;

  const goToImage = useCallback((index) => {
    if (index === activeImageIndex) return;
    setPreviousImageIndex(activeImageIndex);
    setActiveImageIndex(index);
  }, [activeImageIndex]);

  useEffect(() => {
    if (!isPlaying || isHovered || isFocused || isGalleryOpen || imageCount < 2) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      goToImage((activeImageIndex + 1) % imageCount);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, isFocused, isGalleryOpen, imageCount, activeImageIndex, goToImage]);

  useEffect(() => {
    if (imageCount < 2) return;
    const nextImage = new Image();
    nextImage.src = cop31Images[(activeImageIndex + 1) % imageCount];
  }, [activeImageIndex, imageCount]);

  const showPreviousImage = () => {
    goToImage((activeImageIndex - 1 + imageCount) % imageCount);
  };

  const showNextImage = () => {
    goToImage((activeImageIndex + 1) % imageCount);
  };

  return (
    <Layout>
      <section className="mt-16 px-0 py-0">
        <div className="cop31-page">
          <img src={tulipImage} alt="" aria-hidden="true" className="cop31-pattern cop31-pattern-left" />
          <img src={patternImage} alt="" aria-hidden="true" className="cop31-pattern cop31-pattern-right" />
          <div className="cop31-content">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div className="max-w-2xl py-2 text-left lg:py-6">
                <header className="mb-8">
                  <img
                    src={siteConfig.COP31_LOGO}
                    alt="COP31 Türkiye Antalya"
                    className="mb-5 h-16 w-auto object-contain sm:h-20"
                  />
                  <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                    COP31 ve iklim eylemi
                  </h1>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                    İklim değişikliğiyle mücadelede ortak hedefler ve yerel adımlar.
                  </p>
                </header>

                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  Küresel hedeflerden yerel dönüşüme
                </h2>
                <p className="mt-4 leading-relaxed text-slate-700">
                  COP31, iklim değişikliğiyle mücadele ve sürdürülebilir bir gelecek
                  için uluslararası iş birliğinin ele alındığı önemli bir buluşmadır.
                  Bu galeride COP31 ile ilgili etkinliklerden fotoğrafları
                  inceleyebilirsiniz.
                </p>

                <div className="mt-7 border-l-4 border-green-600 pl-5">
                  <h3 className="text-lg font-semibold text-slate-900">
                    İklim eylemi yerelde başlar
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-700">
                    Enerji ve su tasarrufu, atıkların azaltılması ve yeşil alanların
                    korunması gibi uygulamalar, daha sürdürülebilir kentlere katkı
                    sağlar. Yeşil İşyeri projesi de işyerlerinde çevreye duyarlı
                    uygulamaların yaygınlaşmasını destekler.
                  </p>
                </div>
              </div>

              <div className="cop31-gallery" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onFocusCapture={() => setIsFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false); }} role="region" aria-roledescription="slayt gösterisi" aria-label="COP31 etkinlik fotoğrafları">
                <button ref={triggerRef} type="button" className="cop31-photo" onClick={openGallery} aria-label={`Fotoğraf ${activeImageIndex + 1}: tam boyutta aç`}>
                  {previousImageIndex !== null && <img key={`previous-${activeImageIndex}`} className="cop31-slide cop31-slide-out" src={cop31Images[previousImageIndex]} alt="" aria-hidden="true" />}
                  <img key={activeImageIndex} className={previousImageIndex === null ? "cop31-slide" : "cop31-slide cop31-slide-in"} src={cop31Images[activeImageIndex]} alt={`COP31 etkinliğinden fotoğraf ${activeImageIndex + 1}`} decoding="async" />
                  <span className="cop31-enlarge">Tam ekran görüntüle ↗</span>
                </button>
                <div className="cop31-controls">
                  <button type="button" onClick={showPreviousImage} aria-label="Önceki fotoğraf">←</button>
                  <span aria-live={isPlaying && !isGalleryOpen ? "off" : "polite"}>{activeImageIndex + 1} / {imageCount}</span>
                  <button type="button" onClick={showNextImage} aria-label="Sonraki fotoğraf">→</button>
                </div>
                <button type="button" className="cop31-playback" onClick={() => setIsPlaying((playing) => !playing)}>{isPlaying ? "Slaytı duraklat" : "Slaytı oynat"}</button>
                <div className="cop31-dots" aria-label="Fotoğraf seç">
                  {cop31Images.map((image, index) => <button key={image} type="button" aria-label={`${index + 1}. fotoğrafa git`} aria-current={index === activeImageIndex ? "true" : undefined} onClick={() => goToImage(index)} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <dialog ref={dialogRef} className="cop31-lightbox" onClose={restorePage} onClick={(event) => { if (event.target === event.currentTarget) closeGallery(); }} onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); showPreviousImage(); } if (event.key === "ArrowRight") { event.preventDefault(); showNextImage(); } }} aria-label="COP31 fotoğraf galerisi">
        <button autoFocus type="button" className="cop31-close" onClick={closeGallery} aria-label="Galeriyi kapat">✕</button>
        <img src={cop31Images[activeImageIndex]} alt={`COP31 etkinliğinden fotoğraf ${activeImageIndex + 1}`} />
        <div className="cop31-controls">
          <button type="button" onClick={showPreviousImage} aria-label="Önceki fotoğraf">←</button>
          <span aria-live={isPlaying && !isGalleryOpen ? "off" : "polite"}>{activeImageIndex + 1} / {imageCount}</span>
          <button type="button" onClick={showNextImage} aria-label="Sonraki fotoğraf">→</button>
        </div>
      </dialog>
    </Layout>
  );
};

export default Cop31;
