import React, { useState } from 'react';
import { X, Trash2, CheckCircle2, Circle, Copy, Check, Dumbbell } from 'lucide-react';

export default function WorkoutDrawer({
  isOpen,
  onClose,
  workoutList,
  onToggleDone,
  onRemoveExercise,
  onClearAll,
}) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const completedCount = workoutList.filter((w) => w.done).length;

  const handleCopy = async () => {
    const text = workoutList
      .map(
        (ex, i) =>
          `${i + 1}. ${ex.name} (${ex.muscleName}) — ${ex.setsReps || '3 sets × 10–12 reps'} [${
            ex.done ? 'DONE' : 'TODO'
          }]`
      )
      .join('\n');
    try {
      await navigator.clipboard.writeText(`MUSCLE UP — Today's Workout\n\n${text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="workout-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Today's Workout Builder"
      >
        <div className="drawer-header">
          <div>
            <h3>Today&apos;s Workout</h3>
            <span>
              {completedCount} of {workoutList.length} completed
            </span>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close drawer">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {workoutList.length === 0 ? (
            <div className="drawer-empty">
              <Dumbbell size={32} />
              <h4>No exercises added yet</h4>
              <p>
                Click <strong>Add to Workout</strong> on any muscle exercise or generate a
                day in the <strong>AI Coach</strong> to build your session.
              </p>
            </div>
          ) : (
            <ul className="drawer-list">
              {workoutList.map((item) => (
                <li key={item.id} className={`drawer-item ${item.done ? 'done' : ''}`}>
                  <button
                    type="button"
                    className="check-toggle"
                    onClick={() => onToggleDone(item.id)}
                    aria-label={item.done ? 'Mark incomplete' : 'Mark complete'}
                  >
                    {item.done ? (
                      <CheckCircle2 size={20} className="checked-icon" />
                    ) : (
                      <Circle size={20} />
                    )}
                  </button>

                  <div className="drawer-item-info">
                    <strong>{item.name}</strong>
                    <span>
                      {item.muscleName} • {item.setsReps || '3 sets × 10–12 reps'}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="remove-item-btn"
                    onClick={() => onRemoveExercise(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {workoutList.length > 0 && (
          <div className="drawer-footer">
            <button type="button" className="btn-outline-sm" onClick={handleCopy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Copied!' : 'Copy Plan'}</span>
            </button>
            <button type="button" className="btn-danger-sm" onClick={onClearAll}>
              <Trash2 size={15} />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
