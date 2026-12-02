import React, { useEffect, useMemo, useState } from 'react';
import { Calculator, Flame, Timer, Dumbbell, Play, Pause, RotateCcw } from 'lucide-react';

export default function FitnessTools() {
  // TDEE & Macro Calculator
  const [weightKg, setWeightKg] = useState(72);
  const [heightCm, setHeightCm] = useState(175);
  const [age, setAge] = useState(24);
  const [sex, setSex] = useState('male');
  const [activity, setActivity] = useState(1.55);
  const [goalAdj, setGoalAdj] = useState(300);

  // 1RM Calculator
  const [liftWeight, setLiftWeight] = useState(80);
  const [liftReps, setLiftReps] = useState(6);

  // Rest Timer
  const [presetSec, setPresetSec] = useState(90);
  const [secondsLeft, setSecondsLeft] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const metrics = useMemo(() => {
    const hM = Math.max(heightCm / 100, 0.5);
    const bmi = weightKg / (hM * hM);
    const baseBmr =
      sex === 'male'
        ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
        : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
    const tdee = Math.round(baseBmr * activity);
    const targetCalories = Math.max(1200, tdee + goalAdj);
    const proteinG = Math.round(weightKg * 2.0);
    const fatG = Math.round(weightKg * 0.8);
    const carbsG = Math.max(
      50,
      Math.round((targetCalories - proteinG * 4 - fatG * 9) / 4)
    );
    return {
      bmi: bmi.toFixed(1),
      tdee,
      targetCalories,
      proteinG,
      fatG,
      carbsG,
    };
  }, [weightKg, heightCm, age, sex, activity, goalAdj]);

  const oneRepMax = useMemo(() => {
    if (liftReps <= 1) return Math.round(liftWeight);
    // Epley formula
    return Math.round(liftWeight * (1 + liftReps / 30));
  }, [liftWeight, liftReps]);

  const formatClock = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section id="tools" className="section-block">
      <div className="container-main">
        <div className="section-header">
          <div>
            <span className="section-kicker">
              <Calculator size={14} /> Interactive Gym Utilities
            </span>
            <h2 className="section-title">Fitness &amp; Training Tools</h2>
            <p className="section-subtitle">
              Calculate your daily calories, protein macros, BMI, estimated 1-Rep Max, and
              time your rest intervals right inside the app.
            </p>
          </div>
        </div>

        <div className="tools-grid">
          {/* Tool 1: Calorie, Macro & BMI Calculator */}
          <div className="tool-card tool-card-wide">
            <div className="tool-card-head">
              <Flame size={20} className="tool-icon" />
              <div>
                <h3>TDEE, Macro &amp; BMI Calculator</h3>
                <p>Mifflin-St Jeor metabolic equation</p>
              </div>
            </div>

            <div className="tool-form-grid">
              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  min={35}
                  max={250}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value) || 0)}
                />
              </div>
              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  min={120}
                  max={230}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value) || 0)}
                />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  min={14}
                  max={90}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value) || 0)}
                />
              </div>
              <div className="form-group">
                <label>Biological Sex</label>
                <select value={sex} onChange={(e) => setSex(e.target.value)}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="form-group">
                <label>Activity Level</label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(Number(e.target.value))}
                >
                  <option value={1.2}>Sedentary (Desk job)</option>
                  <option value={1.375}>Light (1–2 workouts/wk)</option>
                  <option value={1.55}>Moderate (3–5 workouts/wk)</option>
                  <option value={1.725}>High (6+ hard sessions/wk)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Goal Target</label>
                <select
                  value={goalAdj}
                  onChange={(e) => setGoalAdj(Number(e.target.value))}
                >
                  <option value={-450}>Fat Loss (-450 kcal)</option>
                  <option value={0}>Maintenance (0 kcal)</option>
                  <option value={300}>Lean Gain (+300 kcal)</option>
                </select>
              </div>
            </div>

            <div className="tool-results-strip">
              <div className="result-metric">
                <span>Daily Target</span>
                <strong>{metrics.targetCalories} kcal</strong>
                <small>TDEE: {metrics.tdee} kcal</small>
              </div>
              <div className="result-metric">
                <span>Protein</span>
                <strong>{metrics.proteinG}g</strong>
                <small>2.0g / kg</small>
              </div>
              <div className="result-metric">
                <span>Carbs</span>
                <strong>{metrics.carbsG}g</strong>
                <small>Training fuel</small>
              </div>
              <div className="result-metric">
                <span>Fats / BMI</span>
                <strong>{metrics.fatG}g</strong>
                <small>BMI: {metrics.bmi}</small>
              </div>
            </div>
          </div>

          {/* Tool 2: 1-Rep Max Estimator */}
          <div className="tool-card">
            <div className="tool-card-head">
              <Dumbbell size={20} className="tool-icon" />
              <div>
                <h3>1-Rep Max Estimator</h3>
                <p>Epley strength formula</p>
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Weight Lifted (kg)</label>
                <input
                  type="number"
                  min={5}
                  max={500}
                  value={liftWeight}
                  onChange={(e) => setLiftWeight(Number(e.target.value) || 0)}
                />
              </div>
              <div className="form-group">
                <label>Reps Completed</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={liftReps}
                  onChange={(e) => setLiftReps(Number(e.target.value) || 1)}
                />
              </div>
            </div>

            <div className="one-rm-display">
              <span>Estimated 1RM</span>
              <strong>{oneRepMax} kg</strong>
              <div className="pct-grid">
                <span>90%: {Math.round(oneRepMax * 0.9)} kg</span>
                <span>80%: {Math.round(oneRepMax * 0.8)} kg</span>
                <span>70%: {Math.round(oneRepMax * 0.7)} kg</span>
              </div>
            </div>
          </div>

          {/* Tool 3: Workout Rest Timer */}
          <div className="tool-card">
            <div className="tool-card-head">
              <Timer size={20} className="tool-icon" />
              <div>
                <h3>Set Rest Timer</h3>
                <p>Stay on pace between working sets</p>
              </div>
            </div>

            <div className="timer-clock">
              <span className={secondsLeft === 0 ? 'done' : ''}>
                {formatClock(secondsLeft)}
              </span>
            </div>

            <div className="timer-presets">
              {[45, 60, 90, 120].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`preset-btn ${presetSec === sec ? 'active' : ''}`}
                  onClick={() => {
                    setPresetSec(sec);
                    setSecondsLeft(sec);
                    setTimerRunning(false);
                  }}
                >
                  {sec}s
                </button>
              ))}
            </div>

            <div className="timer-controls">
              <button
                type="button"
                className="btn-primary-sm"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(presetSec);
                  setTimerRunning((r) => !r);
                }}
              >
                {timerRunning ? <Pause size={15} /> : <Play size={15} />}
                <span>{timerRunning ? 'Pause' : 'Start Rest'}</span>
              </button>
              <button
                type="button"
                className="btn-outline-sm"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(presetSec);
                }}
              >
                <RotateCcw size={15} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
