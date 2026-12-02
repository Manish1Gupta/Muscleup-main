import React, { useState } from 'react';
import {
  Dumbbell,
  Sparkles,
  Utensils,
  Calculator,
  Salad,
  ClipboardList,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'exercises', label: 'Exercises', icon: Dumbbell },
  { id: 'ai-coach', label: 'AI Coach', icon: Sparkles, badge: 'AI' },
  { id: 'diet-plan', label: 'Diet Plan', icon: Salad },
  { id: 'recipes', label: 'Recipes', icon: Utensils },
  { id: 'tools', label: 'Tools', icon: Calculator },
];

export default function Navbar({
  activeSection,
  onNavigate,
  workoutCount,
  onOpenWorkout,
  theme,
  onToggleTheme,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => handleSelect('top')}
          aria-label="Muscle Up Home"
        >
          <span className="brand-icon">
            <Dumbbell size={20} strokeWidth={2.5} />
          </span>
          <span className="brand-text">
            MUSCLE<span>UP</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className={`nav-link ${activeSection === id ? 'active' : ''}`}
            >
              <Icon size={16} />
              <span>{label}</span>
              {badge && <span className="nav-ai-badge">{badge}</span>}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="workout-pill-btn"
            onClick={onOpenWorkout}
            title="Open Today's Workout Builder"
          >
            <ClipboardList size={16} />
            <span className="hide-sm">Workout</span>
            <span className="count-badge">{workoutCount}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className={`mobile-nav-link ${activeSection === id ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge && <span className="nav-ai-badge">{badge}</span>}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
