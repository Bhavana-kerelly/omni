import React from 'react';

export default function HeroVideo({ videoRef, isLoaded, onVideoError }) {
  return (
    <div className="hero-video-background-layer">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hospital-hero-poster.jpg"
        className="hero-video-media"
        onError={onVideoError}
        aria-hidden="true"
      >
        <source src="/videos/omni-hero.mp4" type="video/mp4" />
        <source src="/videos/cardiology.mp4" type="video/mp4" />
      </video>

      {/* Multi-layer Overlays for cinematic readability */}
      {/* 1. Left Gradient Overlay (55-60% width) */}
      <div className="hero-left-gradient-overlay" aria-hidden="true" />
      {/* 2. Bottom Dark Gradient Overlay */}
      <div className="hero-bottom-gradient-overlay" aria-hidden="true" />
      {/* 3. Subtle Dark Blue Cinematic Tint */}
      <div className="hero-cinematic-tint-overlay" aria-hidden="true" />
    </div>
  );
}
