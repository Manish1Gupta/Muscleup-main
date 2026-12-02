import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Send,
  Wand2,
  MessageSquare,
  KeyRound,
  Plus,
  CheckCircle2,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';
import { MUSCLE_GROUPS } from '../data/fitnessData';
import {
  askAICoach,
  generateAIWorkoutPlan,
  getSavedApiKey,
  saveApiKey,
} from '../utils/aiCoach';

const GOALS = ['Hypertrophy', 'Strength', 'Fat Loss & Conditioning', 'Core & Mobility'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const EQUIPMENT_OPTS = ['Full Gym', 'Dumbbells Only', 'Bodyweight Only'];

const QUICK_PROMPTS = [
  'How do I grow my upper chest?',
  'Explain teres major vs lats',
  'How much protein do I need daily?',
  'Give me a 20-min arm & core finisher',
];

function renderFormattedLine(line, idx) {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <span key={idx}>
      {parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={pIdx}>{part.slice(1, -1)}</em>;
        }
        return <React.Fragment key={pIdx}>{part}</React.Fragment>;
      })}
    </span>
  );
}

function FormattedMessage({ text }) {
  const lines = text.split('\n');
  return (
    <div className="ai-msg-formatted">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="msg-spacer" />;
        if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
          return (
            <div key={idx} className="msg-bullet">
              <span className="bullet-dot">•</span>
              <div>{renderFormattedLine(trimmed.slice(2), idx)}</div>
            </div>
          );
        }
        return (
          <p key={idx} className="msg-para">
            {renderFormattedLine(line, idx)}
          </p>
        );
      })}
    </div>
  );
}

export default function AICoachSection({
  pendingPrompt,
  onClearPendingPrompt,
  onAddMultipleToWorkout,
}) {
  const [activeTab, setActiveTab] = useState('generator');
  const [apiKey, setApiKey] = useState(() => getSavedApiKey());
  const [showKeyPanel, setShowKeyPanel] = useState(false);
  const [keyDraft, setKeyDraft] = useState(() => getSavedApiKey());

  // Workout Generator State
  const [goal, setGoal] = useState('Hypertrophy');
  const [level, setLevel] = useState('Intermediate');
  const [equipment, setEquipment] = useState('Full Gym');
  const [daysPerWeek, setDaysPerWeek] = useState(4);
  const [focusMuscles, setFocusMuscles] = useState(['chest', 'teres', 'shoulders', 'abs']);
  const [plan, setPlan] = useState(null);
  const [generatingPlan, setGeneratingPlan] = useState(false);
  const [loadedDayIndex, setLoadedDayIndex] = useState(null);

  // Chat State
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      mode: apiKey ? 'Gemini Live Ready' : 'Smart Built-in AI',
      text: "Hey! I'm your **MuscleUp AI Coach**. Ask me anything about muscle anatomy, exercise form, lagging body parts, or nutrition—or switch to **Workout Generator** to create a tailored weekly split.",
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (pendingPrompt) {
      setActiveTab('chat');
      handleSendChat(pendingPrompt);
      onClearPendingPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, chatLoading]);

  const toggleFocusMuscle = (id) => {
    setFocusMuscles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    setGeneratingPlan(true);
    setLoadedDayIndex(null);
    try {
      const result = await generateAIWorkoutPlan(
        { goal, level, equipment, daysPerWeek, focusMuscles },
        apiKey
      );
      setPlan(result);
    } finally {
      setGeneratingPlan(false);
    }
  };

  const handleSendChat = async (overrideText) => {
    const text = (overrideText ?? chatInput).trim();
    if (!text || chatLoading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setChatInput('');
    setChatLoading(true);

    try {
      const reply = await askAICoach(text, apiKey);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          mode: reply.mode,
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    saveApiKey(keyDraft);
    setApiKey(keyDraft.trim());
    setShowKeyPanel(false);
  };

  const handleLoadDayToWorkout = (day, idx) => {
    onAddMultipleToWorkout(
      day.exercises.map((ex) => ({
        id: ex.id || `${day.title}-${ex.name}`,
        name: ex.name,
        muscleName: ex.muscleName,
        equipment: ex.equipment,
        setsReps: ex.prescribed,
        target: ex.target,
        steps: ex.steps || [],
      }))
    );
    setLoadedDayIndex(idx);
  };

  return (
    <section id="ai-coach" className="section-block ai-section">
      <div className="container-main">
        <div className="section-header ai-header-row">
          <div>
            <span className="section-kicker ai-kicker">
              <Sparkles size={14} /> Powered by MuscleUp AI
            </span>
            <h2 className="section-title">AI Workout Studio &amp; Fitness Coach</h2>
            <p className="section-subtitle">
              Generate custom training splits by goal and equipment, or chat with the AI
              Coach for form cues, recovery tips, and macro guidance.
            </p>
          </div>

          <div className="ai-controls-right">
            <div className="ai-status-pill">
              <span className={`status-dot ${apiKey ? 'live' : 'local'}`} />
              <span>{apiKey ? 'Gemini Live Key Active' : 'Smart Built-in AI Mode'}</span>
            </div>
            <button
              type="button"
              className="btn-outline-sm"
              onClick={() => setShowKeyPanel((prev) => !prev)}
            >
              <KeyRound size={14} />
              <span>{apiKey ? 'API Key' : 'Optional Gemini Key'}</span>
            </button>
          </div>
        </div>

        {showKeyPanel && (
          <form className="api-key-panel" onSubmit={handleSaveApiKey}>
            <div className="api-key-info">
              <strong>Optional Live Gemini Upgrade:</strong> MuscleUp AI works out of the
              box using our smart local coaching engine. Paste a Google Gemini API key
              (saved only in your browser&apos;s localStorage) to enable live generative AI
              responses.
            </div>
            <div className="api-key-input-row">
              <input
                type="password"
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                placeholder="AIza... (leave empty for built-in AI mode)"
              />
              <button type="submit" className="btn-primary-sm">
                Save Key
              </button>
            </div>
          </form>
        )}

        {/* AI Mode Switcher */}
        <div className="ai-tabs">
          <button
            type="button"
            className={`ai-tab-btn ${activeTab === 'generator' ? 'active' : ''}`}
            onClick={() => setActiveTab('generator')}
          >
            <Wand2 size={17} />
            <span>AI Workout Generator</span>
          </button>
          <button
            type="button"
            className={`ai-tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <MessageSquare size={17} />
            <span>Ask AI Coach</span>
          </button>
        </div>

        {activeTab === 'generator' ? (
          <div className="ai-generator-grid">
            <form className="ai-config-card" onSubmit={handleGeneratePlan}>
              <div className="card-heading">
                <SlidersHorizontal size={18} />
                <h3>Configure Your Split</h3>
              </div>

              <div className="form-group">
                <label>Primary Goal</label>
                <div className="chip-select-grid">
                  {GOALS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`select-chip ${goal === g ? 'active' : ''}`}
                      onClick={() => setGoal(g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Experience Level</label>
                  <select value={level} onChange={(e) => setLevel(e.target.value)}>
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Equipment Access</label>
                  <select value={equipment} onChange={(e) => setEquipment(e.target.value)}>
                    {EQUIPMENT_OPTS.map((eq) => (
                      <option key={eq} value={eq}>
                        {eq}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Training Days / Week: {daysPerWeek} days</label>
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                  className="range-slider"
                />
                <div className="range-labels">
                  <span>2 days</span>
                  <span>3 days</span>
                  <span>4 days</span>
                  <span>5 days</span>
                </div>
              </div>

              <div className="form-group">
                <label>Focus Muscle Groups (optional — leave none for full body)</label>
                <div className="muscle-chips-wrap">
                  {MUSCLE_GROUPS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`muscle-mini-chip ${
                        focusMuscles.includes(m.id) ? 'active' : ''
                      }`}
                      onClick={() => toggleFocusMuscle(m.id)}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary full-width"
                disabled={generatingPlan}
              >
                {generatingPlan ? (
                  <>
                    <Loader2 size={18} className="spin" />
                    <span>Generating Your Blueprint...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span>Generate AI Workout Plan</span>
                  </>
                )}
              </button>
            </form>

            <div className="ai-result-panel">
              {!plan ? (
                <div className="ai-placeholder-box">
                  <div className="placeholder-icon-ring">
                    <Wand2 size={28} />
                  </div>
                  <h3>Your Personalized Split Appears Here</h3>
                  <p>
                    Choose your training goal, equipment, and muscle priorities on the left,
                    then hit <strong>Generate AI Workout Plan</strong> to create a ready-to-run
                    program you can load straight into your workout tracker.
                  </p>
                </div>
              ) : (
                <div className="generated-plan-wrap">
                  <div className="plan-banner">
                    <div>
                      <span className="plan-source-tag">{plan.source}</span>
                      <h3>Custom {daysPerWeek}-Day Training Blueprint</h3>
                      <p>{plan.summary}</p>
                    </div>
                  </div>

                  <div className="plan-days-list">
                    {plan.days.map((day, idx) => (
                      <div key={idx} className="plan-day-card">
                        <div className="plan-day-header">
                          <h4>{day.title}</h4>
                          <button
                            type="button"
                            className={`load-day-btn ${
                              loadedDayIndex === idx ? 'loaded' : ''
                            }`}
                            onClick={() => handleLoadDayToWorkout(day, idx)}
                          >
                            {loadedDayIndex === idx ? (
                              <>
                                <CheckCircle2 size={14} />
                                <span>Loaded to Workout</span>
                              </>
                            ) : (
                              <>
                                <Plus size={14} />
                                <span>Load Day</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="plan-ex-rows">
                          {day.exercises.map((ex, eIdx) => (
                            <div key={eIdx} className="plan-ex-row">
                              <div>
                                <strong>{ex.name}</strong>
                                <span className="plan-ex-sub">
                                  {ex.muscleName} • {ex.equipment}
                                </span>
                              </div>
                              <div className="plan-ex-metrics">
                                <span className="sets-chip">{ex.prescribed}</span>
                                <span className="rest-chip">{ex.rest}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="ai-chat-shell">
            <div className="quick-prompts-bar">
              <span className="quick-label">Quick prompts:</span>
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  className="quick-prompt-chip"
                  onClick={() => handleSendChat(qp)}
                >
                  {qp}
                </button>
              ))}
            </div>

            <div className="chat-messages-box">
              {messages.map((msg) => (
                <div key={msg.id} className={`chat-bubble-row ${msg.role}`}>
                  <div className={`chat-bubble ${msg.role}`}>
                    {msg.role === 'assistant' && (
                      <div className="chat-role-tag">
                        <Sparkles size={12} />
                        <span>MuscleUp AI • {msg.mode}</span>
                      </div>
                    )}
                    <FormattedMessage text={msg.text} />
                  </div>
                </div>
              ))}

              {chatLoading && (
                <div className="chat-bubble-row assistant">
                  <div className="chat-bubble assistant typing-bubble">
                    <Loader2 size={16} className="spin" />
                    <span>Coach is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form
              className="chat-input-bar"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about exercises, form fixes, macros, or workout splits..."
                aria-label="Ask AI Coach"
              />
              <button
                type="submit"
                className="btn-primary"
                disabled={chatLoading || !chatInput.trim()}
              >
                <Send size={16} />
                <span>Send</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
