import React from 'react';
import { Dumbbell, ArrowUp, Mail, Phone } from 'lucide-react';

export default function Footer({ onBackToTop }) {
  return (
    <footer className="site-footer">
      <div className="container-main footer-grid">
        <div className="footer-brand">
          <div className="brand-btn static">
            <span className="brand-icon">
              <Dumbbell size={20} strokeWidth={2.5} />
            </span>
            <span className="brand-text">
              MUSCLE<span>UP</span>
            </span>
          </div>
          <p>
            MUSCLE UP is an interactive exercise guide and AI training studio built to help
            you train every muscle group effectively and safely.
          </p>
        </div>

        <div className="footer-col">
          <h4>About</h4>
          <p>
            Simplified anatomy, verified movement cues, goal-driven meal templates, and
            built-in fitness utilities—upgraded to React.
          </p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p className="contact-line">
            <Mail size={15} /> mg8552638@gmail.com
          </p>
          <p className="contact-line">
            <Phone size={15} /> +91XXXXXXX342
          </p>
          <button type="button" className="back-top-btn" onClick={onBackToTop}>
            <ArrowUp size={15} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
