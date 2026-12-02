import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MuscleExplorer from './components/MuscleExplorer';
import AICoachSection from './components/AICoachSection';
import DietAndRecipes from './components/DietAndRecipes';
import FitnessTools from './components/FitnessTools';
import WorkoutDrawer from './components/WorkoutDrawer';
import Footer from './components/Footer';

const WORKOUT_STORAGE_KEY = 'muscleup_today_workout';
const THEME_STORAGE_KEY = 'muscleup_theme';

export default function App() {
  const [activeSection, setActiveSection] = useState('exercises');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pendingAIPrompt, setPendingAIPrompt] = useState('');

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [workoutList, setWorkoutList] = useState(() => {
    try {
      const saved = localStorage.getItem(WORKOUT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(WORKOUT_STORAGE_KEY, JSON.stringify(workoutList));
    } catch {
      // ignore
    }
  }, [workoutList]);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddExercise = (exercise) => {
    setWorkoutList((prev) => {
      if (prev.some((item) => item.id === exercise.id)) {
        return prev.filter((item) => item.id !== exercise.id);
      }
      return [...prev, { ...exercise, done: false }];
    });
  };

  const handleAddMultipleToWorkout = (exercises) => {
    setWorkoutList((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const newOnes = exercises
        .filter((ex) => !existingIds.has(ex.id))
        .map((ex) => ({ ...ex, done: false }));
      return [...prev, ...newOnes];
    });
    setDrawerOpen(true);
  };

  const handleToggleDone = (id) => {
    setWorkoutList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleRemoveExercise = (id) => {
    setWorkoutList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAskAIAboutMuscle = (muscleName) => {
    setPendingAIPrompt(`What are the best exercises and form tips to grow ${muscleName}?`);
    scrollToSection('ai-coach');
  };

  return (
    <div className="app-shell">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        workoutCount={workoutList.length}
        onOpenWorkout={() => setDrawerOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <HeroSection
          onExploreExercises={() => scrollToSection('exercises')}
          onLaunchAI={() => scrollToSection('ai-coach')}
        />

        <MuscleExplorer
          workoutList={workoutList}
          onAddExercise={handleAddExercise}
          onAskAIAboutMuscle={handleAskAIAboutMuscle}
        />

        <AICoachSection
          pendingPrompt={pendingAIPrompt}
          onClearPendingPrompt={() => setPendingAIPrompt('')}
          onAddMultipleToWorkout={handleAddMultipleToWorkout}
        />

        <DietAndRecipes />

        <FitnessTools />
      </main>

      <Footer onBackToTop={() => scrollToSection('top')} />

      <WorkoutDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        workoutList={workoutList}
        onToggleDone={handleToggleDone}
        onRemoveExercise={handleRemoveExercise}
        onClearAll={() => setWorkoutList([])}
      />
    </div>
  );
}
