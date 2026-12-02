import { MUSCLE_GROUPS } from '../data/fitnessData.js';

const GEMINI_KEY_STORAGE = 'muscleup_gemini_api_key';

export function getSavedApiKey() {
  try {
    return localStorage.getItem(GEMINI_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveApiKey(key) {
  try {
    if (key.trim()) {
      localStorage.setItem(GEMINI_KEY_STORAGE, key.trim());
    } else {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    }
  } catch {
    // ignore storage errors
  }
}

async function callGeminiAPI(apiKey, systemInstruction, prompt) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1200,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 140)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini API.');
  return text;
}

function matchEquipment(exerciseEquipment, userEquipment) {
  if (userEquipment === 'Full Gym') return true;
  const eq = exerciseEquipment.toLowerCase();
  if (userEquipment === 'Bodyweight Only') {
    return eq.includes('bodyweight');
  }
  if (userEquipment === 'Dumbbells Only') {
    return eq.includes('dumbbell') || eq.includes('bodyweight');
  }
  return true;
}

function getGoalPrescription(goal, level) {
  const isBeginner = level === 'Beginner';
  if (goal === 'Strength') {
    return {
      sets: isBeginner ? 3 : 4,
      reps: '5–8 reps',
      rest: '120–150s rest',
      note: 'Focus on crisp bar speed, full bracing, and adding 1–2.5 kg when all reps are clean.',
    };
  }
  if (goal === 'Fat Loss & Conditioning') {
    return {
      sets: 3,
      reps: '12–15 reps',
      rest: '45–60s rest',
      note: 'Keep rest intervals tight and superset non-competing muscles to elevate heart rate.',
    };
  }
  if (goal === 'Core & Mobility') {
    return {
      sets: 3,
      reps: '12–20 reps / 45s hold',
      rest: '45s rest',
      note: 'Prioritize controlled breathing, pelvic alignment, and zero lower-back compensation.',
    };
  }
  // Hypertrophy default
  return {
    sets: isBeginner ? 3 : 4,
    reps: '8–12 reps',
    rest: '75–90s rest',
    note: 'Use a 2-second lowering phase and train 1–2 reps shy of technical failure.',
  };
}

export function generateLocalWorkoutPlan({
  goal,
  level,
  equipment,
  daysPerWeek,
  focusMuscles,
}) {
  const selectedIds =
    focusMuscles.length > 0
      ? focusMuscles
      : ['chest', 'teres', 'shoulders', 'biceps', 'triceps', 'glutes', 'calves', 'abs'];

  const prescription = getGoalPrescription(goal, level);

  // Build day templates based on daysPerWeek
  const dayBuckets = [];
  if (daysPerWeek <= 2) {
    dayBuckets.push({
      title: 'Day 1 — Upper & Core Focus',
      muscles: selectedIds.filter((m) =>
        ['chest', 'teres', 'shoulders', 'biceps', 'triceps', 'abs'].includes(m)
      ),
    });
    if (daysPerWeek === 2) {
      dayBuckets.push({
        title: 'Day 2 — Lower Body, Glutes & Core',
        muscles: selectedIds.filter((m) => ['glutes', 'calves', 'abs', 'teres'].includes(m)),
      });
    }
  } else if (daysPerWeek === 3) {
    dayBuckets.push(
      {
        title: 'Day 1 — Push (Chest, Shoulders & Triceps)',
        muscles: selectedIds.filter((m) => ['chest', 'shoulders', 'triceps'].includes(m)),
      },
      {
        title: 'Day 2 — Pull & Core (Teres, Back, Biceps & Abs)',
        muscles: selectedIds.filter((m) => ['teres', 'biceps', 'abs'].includes(m)),
      },
      {
        title: 'Day 3 — Lower & Posterior Chain (Glutes, Calves & Core)',
        muscles: selectedIds.filter((m) => ['glutes', 'calves', 'abs'].includes(m)),
      }
    );
  } else {
    dayBuckets.push(
      {
        title: 'Day 1 — Chest & Triceps',
        muscles: selectedIds.filter((m) => ['chest', 'triceps', 'abs'].includes(m)),
      },
      {
        title: 'Day 2 — Upper Back (Teres) & Biceps',
        muscles: selectedIds.filter((m) => ['teres', 'biceps'].includes(m)),
      },
      {
        title: 'Day 3 — Glutes & Calves',
        muscles: selectedIds.filter((m) => ['glutes', 'calves', 'abs'].includes(m)),
      },
      {
        title: 'Day 4 — Shoulders, Arms & Core Finisher',
        muscles: selectedIds.filter((m) => ['shoulders', 'biceps', 'triceps', 'abs'].includes(m)),
      }
    );
    if (daysPerWeek >= 5) {
      dayBuckets.push({
        title: 'Day 5 — Athletic Full-Body & Weak-Point Focus',
        muscles: selectedIds.slice(0, 4),
      });
    }
  }

  // Ensure no empty bucket when user selects a narrow muscle focus
  const nonEmptyBuckets = dayBuckets.map((bucket, idx) => {
    const muscleList = bucket.muscles.length > 0 ? bucket.muscles : [selectedIds[idx % selectedIds.length]];
    const exercises = [];

    muscleList.forEach((muscleId) => {
      const group = MUSCLE_GROUPS.find((g) => g.id === muscleId);
      if (!group) return;

      const compatible = group.exercises.filter((ex) => matchEquipment(ex.equipment, equipment));
      const pool = compatible.length > 0 ? compatible : group.exercises;
      const count = muscleList.length <= 2 ? 2 : 1;

      pool.slice(0, count).forEach((ex) => {
        exercises.push({
          ...ex,
          muscleName: group.name,
          muscleId: group.id,
          prescribed: `${prescription.sets} sets × ${prescription.reps}`,
          rest: prescription.rest,
        });
      });
    });

    return {
      title: bucket.title,
      exercises,
    };
  });

  return {
    source: 'MuscleUp Smart AI Engine',
    summary: `${daysPerWeek}-day ${goal} blueprint tailored for ${level} level using ${equipment}. ${prescription.note}`,
    days: nonEmptyBuckets,
  };
}

export async function generateAIWorkoutPlan(params, apiKey) {
  const localPlan = generateLocalWorkoutPlan(params);
  if (!apiKey) return localPlan;

  const focusNames =
    params.focusMuscles.length > 0
      ? params.focusMuscles.join(', ')
      : 'balanced full body (chest, teres/back, shoulders, biceps, triceps, glutes, calves, abs)';

  const systemInstruction =
    'You are MuscleUp AI Coach, an evidence-based strength and hypertrophy coach. Reply with valid JSON only (no markdown fences) matching {"summary": string, "days": [{"title": string, "exercises": [{"name": string, "muscleName": string, "equipment": string, "prescribed": string, "rest": string, "target": string}]}]}.';

  const prompt = `Build a ${params.daysPerWeek}-day ${params.goal} workout split for a ${params.level} lifter with ${params.equipment}. Focus muscles: ${focusNames}. Include 3-5 exercises per day with realistic sets, reps, and rest times.`;

  try {
    const raw = await callGeminiAPI(apiKey, systemInstruction, prompt);
    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed.days) && parsed.days.length > 0) {
      return {
        source: 'Gemini 2.5 Flash Live AI',
        summary: parsed.summary || localPlan.summary,
        days: parsed.days.map((day, idx) => ({
          title: day.title || `Day ${idx + 1}`,
          exercises: (day.exercises || []).map((ex, eIdx) => ({
            id: `gemini-${idx}-${eIdx}-${Date.now()}`,
            name: ex.name,
            muscleName: ex.muscleName || 'Targeted Muscle',
            equipment: ex.equipment || params.equipment,
            prescribed: ex.prescribed || '3 sets × 10–12 reps',
            rest: ex.rest || '75s rest',
            target: ex.target || ex.muscleName || 'Hypertrophy',
            steps: [
              `Target: ${ex.target || ex.muscleName || 'Primary muscle'}`,
              `Prescription: ${ex.prescribed || '3 sets × 10–12 reps'} (${ex.rest || '75s rest'})`,
            ],
          })),
        })),
      };
    }
  } catch {
    // Graceful fallback to local smart plan
  }

  return localPlan;
}

function generateLocalChatReply(userMessage) {
  const q = userMessage.toLowerCase();

  // Check if user asks about specific muscle group
  const matchedMuscle = MUSCLE_GROUPS.find(
    (m) =>
      q.includes(m.id) ||
      q.includes(m.name.toLowerCase()) ||
      (m.id === 'teres' && (q.includes('back') || q.includes('lat'))) ||
      (m.id === 'abs' && q.includes('core'))
  );

  if (matchedMuscle && (q.includes('workout') || q.includes('train') || q.includes('grow') || q.includes('exercise') || q.includes('best') || q.includes('fix') || q.includes('lagging'))) {
    const topEx = matchedMuscle.exercises
      .map((ex, i) => `${i + 1}. **${ex.name}** (${ex.setsReps}) — targets *${ex.target}*`)
      .join('\n');
    return `Here is my coaching breakdown for **${matchedMuscle.name}** (*${matchedMuscle.subtitle}*):\n\n${topEx}\n\n**Coach Cue:** ${matchedMuscle.proTip}\n\n*Recommended weekly volume:* 10–16 hard sets split across 2 sessions for optimal recovery and hypertrophy.`;
  }

  if (q.includes('protein') || q.includes('diet') || q.includes('calorie') || q.includes('bulk') || q.includes('cut') || q.includes('fat loss') || q.includes('macro')) {
    return `Here is the science-backed nutrition formula I recommend:\n\n- **Protein:** Aim for **1.6–2.2 g per kg** of body weight daily (split across 3–4 meals of 30–45g protein each).\n- **Muscle Gain (Lean Bulk):** Eat **+250 to +350 kcal** above your TDEE.\n- **Fat Loss (Cut):** Aim for **-350 to -500 kcal** below TDEE while keeping protein high to protect muscle.\n- **Fats & Carbs:** Keep dietary fat at **0.7–0.9 g/kg** for hormone health and fill remaining calories with complex carbs to fuel training.\n\n*Tip:* Check the **Tools** tab to calculate your exact TDEE and macro targets in seconds!`;
  }

  if (q.includes('teres') || q.includes('shoulder blade') || q.includes('v-taper') || q.includes('rotator')) {
    return `Great question! People often overlook the **Teres Major** and **Teres Minor**, even though they do huge work:\n\n- **Teres Major** acts as the "little lat," pulling the upper arm down and back to widen your upper-back V-taper. Best moves: *Wide-Grip Lat Pulldowns* & *Chest-Supported Rows*.\n- **Teres Minor** is part of your rotator cuff and externally rotates the arm, keeping shoulders healthy during heavy bench/overhead presses. Best moves: *Rope Face Pulls* & *External Rotations*.`;
  }

  if (q.includes('split') || q.includes('how many days') || q.includes('beginner') || q.includes('routine')) {
    return `The best training split is the one you recover from and hit consistently:\n\n- **3 Days/Week:** Full Body or Push / Pull / Lower\n- **4 Days/Week:** Upper / Lower (ideal balance of frequency & recovery)\n- **5 Days/Week:** Upper / Lower + Push / Pull / Legs\n\nHit each muscle group **2× per week** for optimal growth, and use the **AI Workout Generator** right next to this chat to build your custom split immediately!`;
  }

  if (q.includes('finisher') || q.includes('20 min') || q.includes('quick')) {
    return `Here is a crisp **15–20 Minute High-Density Finisher**:\n\n- **A1:** Dumbbell Lateral Raises — 3 × 15 reps\n- **A2:** Dumbbell Hammer Curls — 3 × 12 reps\n- **A3:** Forearm Plank — 3 × 45 sec\n\nRest 45 seconds after completing all three exercises, then repeat for 3 total rounds. Controlled eccentrics, zero momentum!`;
  }

  return `I'm your **MuscleUp AI Coach**! I can help you with:\n\n- **Muscle-specific form & hypertrophy advice** (Chest, Biceps, Triceps, Shoulders, Teres, Glutes, Calves, Abs)\n- **Custom workout splits** tailored to your equipment & schedule\n- **Protein, calorie & macro targets** for bulking or cutting\n- **Exercise substitutions** if you train with dumbbells or bodyweight only\n\nTry asking something like *"How do I grow my upper chest?"* or *"How much protein do I need daily?"*, or switch to the **Workout Generator** tab for a full multi-day blueprint!`;
}

export async function askAICoach(userMessage, apiKey) {
  if (!apiKey) {
    return {
      text: generateLocalChatReply(userMessage),
      mode: 'Smart Built-in AI',
    };
  }

  const systemInstruction =
    'You are MuscleUp AI Coach, a friendly, concise, evidence-based strength training and nutrition assistant. Format answers cleanly with short bullet points and bold highlights. Keep replies practical, safe, and under 220 words.';

  try {
    const text = await callGeminiAPI(apiKey, systemInstruction, userMessage);
    return { text, mode: 'Gemini 2.5 Flash' };
  } catch (err) {
    return {
      text: `${generateLocalChatReply(userMessage)}\n\n*(Note: Live Gemini request could not complete — ${err.message}. Showing built-in coach guidance.)*`,
      mode: 'Built-in Fallback',
    };
  }
}
