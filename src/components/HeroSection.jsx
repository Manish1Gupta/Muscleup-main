import React from 'react';
import { Sparkles, ArrowDown, ShieldCheck, Layers, Zap } from 'lucide-react';

export default function HeroSection({ onExploreExercises, onLaunchAI }) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="container-main hero-grid">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <Zap size={14} />
            <span>Exercise Directory &amp; AI Training Studio</span>
          </div>

          <h1 className="hero-title">
            The Ultimate Muscle Group Guide &amp;{' '}
            <span className="gradient-text">How To Train Them</span>
          </h1>

          <p className="hero-lead">
            The human body has 650+ distinct muscles—but you don&apos;t need to memorize them
            all to master strength training. We simplify anatomy into core muscle groups with
            science-backed form cues, diet splits, and an interactive AI coach.
          </p>

          <div className="hero-cta-row">
            <button type="button" className="btn-primary" onClick={onLaunchAI}>
              <Sparkles size={18} />
              <span>Build AI Workout Plan</span>
            </button>
            <button type="button" className="btn-secondary" onClick={onExploreExercises}>
              <span>Explore Muscle Directory</span>
              <ArrowDown size={17} />
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <Layers size={18} className="stat-icon" />
              <div>
                <strong>8 Core Groups</strong>
                <span>Full-body coverage</span>
              </div>
            </div>
            <div className="stat-item">
              <ShieldCheck size={18} className="stat-icon" />
              <div>
                <strong>Form-First Cues</strong>
                <span>Injury-smart guides</span>
              </div>
            </div>
            <div className="stat-item">
              <Sparkles size={18} className="stat-icon" />
              <div>
                <strong>AI Coach + Tools</strong>
                <span>Macros, 1RM &amp; splits</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="anatomy-frame">
            <div className="anatomy-frame-header">
              <span className="dot red" />
              <span className="dot amber" />
              <span className="dot green" />
              <span className="frame-label">Human Muscular Anatomy Map</span>
            </div>
            <div className="anatomy-img-wrap">
              <img
                src="./images/anatomy.jpg"
                alt="Human muscular anatomy guide showing major front and back muscle groups"
                className="anatomy-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
