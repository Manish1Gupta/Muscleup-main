import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Check,
  Sparkles,
  ChevronRight,
  Lightbulb,
  Dumbbell,
  Target,
} from 'lucide-react';
import { MUSCLE_GROUPS } from '../data/fitnessData';

const EQUIPMENT_FILTERS = ['All', 'Bodyweight', 'Dumbbells', 'Barbell', 'Cable / Machine'];

export default function MuscleExplorer({
  workoutList,
  onAddExercise,
  onAskAIAboutMuscle,
}) {
  const [selectedMuscleId, setSelectedMuscleId] = useState(MUSCLE_GROUPS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [equipmentFilter, setEquipmentFilter] = useState('All');

  const selectedMuscle = useMemo(
    () => MUSCLE_GROUPS.find((m) => m.id === selectedMuscleId) || MUSCLE_GROUPS[0],
    [selectedMuscleId]
  );

  // Filter muscle groups or exercises by search / equipment
  const filteredExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const basePool = q
      ? MUSCLE_GROUPS.flatMap((m) =>
          m.exercises.map((ex) => ({ ...ex, muscleName: m.name, muscleId: m.id }))
        )
      : selectedMuscle.exercises.map((ex) => ({
          ...ex,
          muscleName: selectedMuscle.name,
          muscleId: selectedMuscle.id,
        }));

    return basePool.filter((ex) => {
      const matchesSearch =
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.target.toLowerCase().includes(q) ||
        ex.muscleName.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q);

      const eqLower = ex.equipment.toLowerCase();
      const matchesEquip =
        equipmentFilter === 'All' ||
        (equipmentFilter === 'Bodyweight' && eqLower.includes('bodyweight')) ||
        (equipmentFilter === 'Dumbbells' && eqLower.includes('dumbbell')) ||
        (equipmentFilter === 'Barbell' && eqLower.includes('barbell')) ||
        (equipmentFilter === 'Cable / Machine' &&
          (eqLower.includes('cable') || eqLower.includes('machine')));

      return matchesSearch && matchesEquip;
    });
  }, [selectedMuscle, searchQuery, equipmentFilter]);

  const isInWorkout = (exerciseId) => workoutList.some((item) => item.id === exerciseId);

  return (
    <section id="exercises" className="section-block">
      <div className="container-main">
        <div className="section-header">
          <div>
            <span className="section-kicker">Interactive Muscle Directory</span>
            <h2 className="section-title">Exercises by Muscle Group</h2>
            <p className="section-subtitle">
              Select a muscle group below to explore anatomy breakdowns, pro cues, and
              step-by-step exercises—or search across all movements.
            </p>
          </div>
        </div>

        {/* Muscle Selector Grid */}
        <div className="muscle-grid" role="tablist" aria-label="Muscle groups">
          {MUSCLE_GROUPS.map((muscle) => {
            const active = muscle.id === selectedMuscleId && !searchQuery.trim();
            return (
              <button
                key={muscle.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`muscle-card ${active ? 'active' : ''}`}
                onClick={() => {
                  setSelectedMuscleId(muscle.id);
                  setSearchQuery('');
                }}
              >
                <div className="muscle-thumb-box">
                  <img src={muscle.image} alt={muscle.name} loading="lazy" />
                </div>
                <div className="muscle-card-meta">
                  <h3>{muscle.name}</h3>
                  <span>{muscle.exercises.length} exercises</span>
                </div>
                <ChevronRight size={16} className="muscle-arrow" />
              </button>
            );
          })}
        </div>

        {/* Search & Equipment Filter Bar */}
        <div className="filter-toolbar">
          <div className="search-input-wrap">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any exercise, muscle, or target (e.g. bench, squat, upper chest)..."
              aria-label="Search exercises"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            )}
          </div>

          <div className="filter-pills">
            {EQUIPMENT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-pill ${equipmentFilter === filter ? 'active' : ''}`}
                onClick={() => setEquipmentFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Muscle Spotlight */}
        {!searchQuery.trim() && (
          <div className="muscle-spotlight">
            <div className="spotlight-img-panel">
              <img src={selectedMuscle.image} alt={selectedMuscle.name} />
            </div>
            <div className="spotlight-content">
              <div className="spotlight-top-row">
                <div>
                  <span className="tag-pill">{selectedMuscle.subtitle}</span>
                  <h3 className="spotlight-title">{selectedMuscle.name}</h3>
                </div>
                <button
                  type="button"
                  className="btn-ai-inline"
                  onClick={() => onAskAIAboutMuscle(selectedMuscle.name)}
                >
                  <Sparkles size={15} />
                  <span>Ask AI Coach about {selectedMuscle.name}</span>
                </button>
              </div>

              <div className="anatomy-text-list">
                {selectedMuscle.anatomy.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pro-tip-box">
                <Lightbulb size={18} className="tip-icon" />
                <div>
                  <strong>Coach Pro Tip:</strong> {selectedMuscle.proTip}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Exercise Cards */}
        <div className="exercise-cards-grid">
          {filteredExercises.length === 0 ? (
            <div className="empty-state-card">
              <p>
                No exercises matched <strong>{searchQuery || equipmentFilter}</strong>. Try
                clearing your filter or asking the AI Coach for custom alternatives!
              </p>
            </div>
          ) : (
            filteredExercises.map((ex, index) => {
              const added = isInWorkout(ex.id);
              return (
                <article key={ex.id} className="exercise-detail-card">
                  <div className="exercise-card-header">
                    <div>
                      <div className="exercise-badges">
                        <span className="badge-subtle">{ex.muscleName}</span>
                        <span className="badge-outline">
                          <Dumbbell size={12} /> {ex.equipment}
                        </span>
                        <span className={`badge-diff diff-${ex.difficulty.toLowerCase()}`}>
                          {ex.difficulty}
                        </span>
                      </div>
                      <h4 className="exercise-title">
                        <span className="exercise-letter">
                          {String.fromCharCode(65 + (index % 26))}
                        </span>
                        {ex.name}
                      </h4>
                    </div>

                    <button
                      type="button"
                      className={`add-workout-btn ${added ? 'added' : ''}`}
                      onClick={() => onAddExercise(ex)}
                    >
                      {added ? (
                        <>
                          <Check size={15} />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus size={15} />
                          <span>Add to Workout</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="exercise-meta-strip">
                    <span>
                      <Target size={14} /> <strong>Target:</strong> {ex.target}
                    </span>
                    <span className="sets-chip">{ex.setsReps}</span>
                  </div>

                  <ol className="exercise-steps">
                    {ex.steps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
