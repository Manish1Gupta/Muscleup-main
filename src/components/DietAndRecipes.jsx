import React, { useState } from 'react';
import { Salad, Utensils, Clock, Flame, Check } from 'lucide-react';
import { DIET_PLANS, RECIPES } from '../data/fitnessData';

export default function DietAndRecipes() {
  const [selectedPlanId, setSelectedPlanId] = useState(DIET_PLANS[0].id);
  const [recipeFilter, setRecipeFilter] = useState('All');

  const activePlan = DIET_PLANS.find((p) => p.id === selectedPlanId) || DIET_PLANS[0];
  const categories = ['All', ...new Set(RECIPES.map((r) => r.category))];
  const visibleRecipes =
    recipeFilter === 'All'
      ? RECIPES
      : RECIPES.filter((r) => r.category === recipeFilter);

  return (
    <>
      {/* Diet Plan Section */}
      <section id="diet-plan" className="section-block">
        <div className="container-main">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <Salad size={14} /> Nutrition Blueprints
              </span>
              <h2 className="section-title">Goal-Based Diet Plans</h2>
              <p className="section-subtitle">
                Pick a nutrition template aligned with your training phase—lean muscle gain,
                fat loss, or performance recomposition.
              </p>
            </div>
          </div>

          <div className="diet-tabs">
            {DIET_PLANS.map((plan) => (
              <button
                key={plan.id}
                type="button"
                className={`diet-tab-card ${selectedPlanId === plan.id ? 'active' : ''}`}
                onClick={() => setSelectedPlanId(plan.id)}
              >
                <span className="diet-tag">{plan.tag}</span>
                <h3>{plan.title}</h3>
                <p className="diet-kcal">{plan.calories}</p>
              </button>
            ))}
          </div>

          <div className="diet-detail-panel">
            <div className="diet-detail-summary">
              <div>
                <h3>{activePlan.title}</h3>
                <p>{activePlan.description}</p>
              </div>
              <div className="macro-pills-row">
                <div className="macro-box protein">
                  <span>Protein</span>
                  <strong>{activePlan.macros.protein}</strong>
                </div>
                <div className="macro-box carbs">
                  <span>Carbs</span>
                  <strong>{activePlan.macros.carbs}</strong>
                </div>
                <div className="macro-box fats">
                  <span>Fats</span>
                  <strong>{activePlan.macros.fats}</strong>
                </div>
              </div>
            </div>

            <div className="meal-grid">
              {activePlan.meals.map((meal, idx) => (
                <div key={idx} className="meal-card">
                  <span className="meal-time">{meal.time}</span>
                  <h4>{meal.name}</h4>
                  <p>{meal.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recipes Section */}
      <section id="recipes" className="section-block alt-surface">
        <div className="container-main">
          <div className="section-header recipes-header-row">
            <div>
              <span className="section-kicker">
                <Utensils size={14} /> High-Protein Kitchen
              </span>
              <h2 className="section-title">Fitness Recipes</h2>
              <p className="section-subtitle">
                Fast, macro-verified meals built to hit daily protein targets without boring
                meal prep.
              </p>
            </div>

            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${recipeFilter === cat ? 'active' : ''}`}
                  onClick={() => setRecipeFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="recipes-grid">
            {visibleRecipes.map((recipe) => (
              <article key={recipe.id} className="recipe-card">
                <div className="recipe-top">
                  <span className="badge-subtle">{recipe.category}</span>
                  <span className="recipe-time">
                    <Clock size={14} /> {recipe.prepTime}
                  </span>
                </div>

                <h3>{recipe.title}</h3>

                <div className="recipe-macros-bar">
                  <span>
                    <Flame size={14} /> {recipe.calories} kcal
                  </span>
                  <span>P: {recipe.protein}g</span>
                  <span>C: {recipe.carbs}g</span>
                  <span>F: {recipe.fats}g</span>
                </div>

                <div className="recipe-body">
                  <div>
                    <h5>Ingredients</h5>
                    <ul className="recipe-list">
                      {recipe.ingredients.map((ing, i) => (
                        <li key={i}>
                          <Check size={13} /> {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5>Prep Steps</h5>
                    <ol className="recipe-steps">
                      {recipe.steps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
