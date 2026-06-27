import { useState, useEffect, useCallback } from 'react';
import type { Banner } from '@/types';
import styles from './BannerCarousel.module.css';

interface BannerCarouselProps {
  banners: Banner[];
}

export function BannerCarousel({ banners }: BannerCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, banners.length, goTo]);

  if (banners.length === 0) return null;

  return (
    <div className={styles.carousel}>
      <div
        className={styles.track}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className={styles.slide}>
            <div
              className={styles.slideInner}
              style={{
                background: banner.gradientColor || undefined,
              }}
            >
              <img
                src={banner.image}
                alt={banner.title || ''}
                className={styles.slideImage}
              />
              <div className={styles.overlay}>
                <div className={styles.overlayContent}>
                  {banner.badge && <span className={styles.badge}>{banner.badge}</span>}
                  {banner.title && <h2 className={styles.title}>{banner.title}</h2>}
                  {banner.description && (
                    <p className={styles.description}>{banner.description}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.controls}>
        <button
          className={styles.arrow}
          onClick={() => goTo((current - 1 + banners.length) % banners.length)}
          aria-label="Previous"
        >
           <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
             <polyline points="15 18 9 12 15 6" />
           </svg>
        </button>
        <div className={styles.dots}>
          {banners.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          className={styles.arrow}
          onClick={() => goTo((current + 1) % banners.length)}
          aria-label="Next"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
