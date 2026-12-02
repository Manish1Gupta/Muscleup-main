export const MUSCLE_GROUPS = [
  {
    id: 'abs',
    name: 'Abs',
    subtitle: 'Core & Obliques',
    image: './images/abs.jpg',
    accent: '#0ea5e9',
    anatomy: [
      'The term "abs" refers to the abdominal muscles located across the front and sides of the trunk.',
      'Major muscles include the rectus abdominis (the "six-pack" muscle), the external obliques, internal obliques, and deep transverse abdominis.',
      'These muscles stabilize your spine, transfer force between upper and lower body, and protect your lower back during compound lifts.'
    ],
    proTip: 'Train abs with controlled tempo and full spinal flexion rather than rushing high-rep momentum sets. Breathe out forcefully at peak contraction.',
    exercises: [
      {
        id: 'abs-crunches',
        name: 'Crunches',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15–20 reps',
        target: 'Upper Rectus Abdominis',
        steps: [
          'Lie on your back with your knees bent and feet flat on the floor.',
          'Place your hands lightly behind your head or cross them over your chest.',
          'Engage your core and lift your upper back off the ground, curling your ribs toward your pelvis.',
          'Exhale as you crunch and inhale as you lower back down under control.',
          'Avoid pulling on your neck — keep your chin neutral and let your abs drive the lift.'
        ]
      },
      {
        id: 'abs-planks',
        name: 'Forearm Planks',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        setsReps: '3 sets × 45–60 sec',
        target: 'Deep Core & Transverse Abdominis',
        steps: [
          'Start in a forearm or push-up position with elbows or hands directly under your shoulders and toes planted.',
          'Keep your body in a straight line from head to heels by bracing your core and squeezing your glutes.',
          'Hold this position without letting your hips sag or pike upward.',
          'Maintain steady breathing while maximizing full-body tension.'
        ]
      },
      {
        id: 'abs-leg-raises',
        name: 'Lying Leg Raises',
        equipment: 'Bodyweight',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 12–15 reps',
        target: 'Lower Abs & Hip Flexors',
        steps: [
          'Lie flat on your back with legs extended and hands tucked slightly under your glutes or by your sides.',
          'Press your lower back firmly into the floor before lifting both legs.',
          'Raise your legs smoothly until they are perpendicular to the floor.',
          'Lower your legs slowly without letting your lower back arch or heels rest on the floor.'
        ]
      },
      {
        id: 'abs-cable-crunch',
        name: 'Cable Rope Crunch',
        equipment: 'Cable / Gym',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 12–15 reps',
        target: 'Full Rectus Abdominis',
        steps: [
          'Kneel below a high cable pulley holding a rope attachment beside your temples.',
          'Keep your hips stationary and flex your spine forward, bringing your elbows toward your thighs.',
          'Pause at the bottom for a 1-second squeeze, then return slowly.'
        ]
      }
    ]
  },
  {
    id: 'biceps',
    name: 'Biceps',
    subtitle: 'Short Head, Long Head & Brachialis',
    image: './images/biceps.jpg',
    accent: '#3b82f6',
    anatomy: [
      'The biceps brachii sits on the front of the upper arm and consists of two heads: the short head (inner) and the long head (outer peak).',
      'The short head originates from the coracoid process of the scapula, while the long head originates from the supraglenoid tubercle near the shoulder joint.',
      'Working alongside the underlying brachialis, the biceps flexes the elbow and supinates the forearm.'
    ],
    proTip: 'Keep your elbows pinned slightly in front of your torso and control the 2–3 second lowering phase for maximum hypertrophy.',
    exercises: [
      {
        id: 'biceps-barbell-curl',
        name: 'Barbell Bicep Curl',
        equipment: 'Barbell',
        difficulty: 'Beginner',
        setsReps: '3–4 sets × 8–12 reps',
        target: 'Short & Long Heads',
        steps: [
          'Stand with feet shoulder-width apart and grip a barbell with an underhand grip slightly wider than shoulder-width.',
          'Keep your elbows close to your sides and curl the barbell toward your shoulders without swinging your torso.',
          'Squeeze hard at the top, then lower the barbell under control to full elbow extension.',
          'Targets both the short and long heads for overall arm mass.'
        ]
      },
      {
        id: 'biceps-preacher-curl',
        name: 'Preacher Curl',
        equipment: 'Barbell / Machine',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 10–12 reps',
        target: 'Short Head & Lower Biceps',
        steps: [
          'Set up on a preacher curl bench or an inclined bench at roughly 45 degrees.',
          'Rest your upper arms firmly against the pad while holding an EZ barbell with an underhand grip.',
          'Curl the bar upward while keeping your upper arms locked against the pad.',
          'Lower the bar slowly to eliminate momentum and maximize stretch.'
        ]
      },
      {
        id: 'biceps-hammer-curl',
        name: 'Dumbbell Hammer Curl',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 10–14 reps',
        target: 'Brachialis & Forearms',
        steps: [
          'Hold a dumbbell in each hand with a neutral grip (palms facing your torso).',
          'Curl the dumbbells toward your shoulders while keeping your palms facing each other throughout.',
          'Lower the weights slowly without letting your shoulders roll forward.',
          'Builds arm thickness by heavily recruiting the brachialis and brachioradialis.'
        ]
      }
    ]
  },
  {
    id: 'chest',
    name: 'Chest',
    subtitle: 'Clavicular & Sternal Pectorals',
    image: './images/chest.jpg',
    accent: '#2563eb',
    anatomy: [
      'The chest muscles are known as the pectoralis muscles, or "pecs," anchored by the large fan-shaped pectoralis major.',
      'It has two primary divisions: the clavicular head (upper chest) attaching near the collarbone and the sternal head (mid/lower chest) attaching to the sternum.',
      'Its main roles are horizontal adduction (bringing arms together across the chest) and shoulder flexion.'
    ],
    proTip: 'Retract and depress your shoulder blades into the bench before pressing—this protects your front delts and puts tension directly onto your pecs.',
    exercises: [
      {
        id: 'chest-bench-press',
        name: 'Flat Bench Press',
        equipment: 'Barbell / Dumbbells',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 6–10 reps',
        target: 'Middle & Lower Chest',
        steps: [
          'Lie on a flat bench with a barbell or dumbbells. For barbell, grip slightly wider than shoulder-width.',
          'Lower the weight to mid-chest with your elbows tucked at roughly a 45-degree angle.',
          'Drive your feet into the floor and press the weight back up to lockout.',
          'A foundational compound movement engaging chest, triceps, and anterior delts.'
        ]
      },
      {
        id: 'chest-incline-press',
        name: 'Incline Dumbbell Press',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3–4 sets × 8–12 reps',
        target: 'Upper Chest (Clavicular Head)',
        steps: [
          'Set an adjustable bench to a 30–45 degree incline.',
          'Hold a dumbbell in each hand above your shoulders with palms facing forward.',
          'Lower the dumbbells smoothly to the sides of your upper chest for a deep stretch.',
          'Press them back up in a slight arc until your arms are extended.'
        ]
      },
      {
        id: 'chest-cable-crossover',
        name: 'Cable Crossover',
        equipment: 'Cable / Gym',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        target: 'Inner & Sternal Chest',
        steps: [
          'Set two cable pulleys around shoulder height and grab one handle in each hand.',
          'Step forward into a staggered stance with a slight bend in your elbows.',
          'Bring your hands together in front of your chest in a wide hugging arc.',
          'Pause for a peak contraction, maintaining constant cable tension on the return.'
        ]
      },
      {
        id: 'chest-pushups',
        name: 'Decline or Standard Push-Ups',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–20 reps',
        target: 'Overall Chest & Core',
        steps: [
          'Place hands slightly wider than shoulder-width on the floor with body rigid.',
          'Lower your chest until it hovers just above the floor, elbows at 45 degrees.',
          'Push forcefully through your palms to return to the plank position.'
        ]
      }
    ]
  },
  {
    id: 'calves',
    name: 'Calves',
    subtitle: 'Gastrocnemius & Soleus',
    image: './images/calves.jpg',
    accent: '#06b6d4',
    anatomy: [
      'The calf muscles (triceps surae) consist of two main muscles: the gastrocnemius and the soleus.',
      'The gastrocnemius is the larger, two-headed visible muscle originating above the knee and inserting into the Achilles tendon.',
      'The soleus lies underneath the gastrocnemius and works strongest when the knee is bent.'
    ],
    proTip: 'Pause for a full 2 seconds at the bottom stretch of every rep—eliminating the Achilles tendon bounce doubles calf stimulus.',
    exercises: [
      {
        id: 'calves-seated-raise',
        name: 'Seated Calf Raises',
        equipment: 'Machine / Dumbbells',
        difficulty: 'Beginner',
        setsReps: '4 sets × 12–20 reps',
        target: 'Soleus & Lower Calf',
        steps: [
          'Sit on a calf raise machine or bench with weights resting across your lower thighs.',
          'Place the balls of your feet on the edge of a raised block and let your heels drop fully.',
          'Push your heels as high as possible by contracting your calves.',
          'Lower slowly to the deepest stretch before starting the next rep.'
        ]
      },
      {
        id: 'calves-leg-press',
        name: 'Leg Press Calf Raises',
        equipment: 'Machine',
        difficulty: 'Beginner',
        setsReps: '3–4 sets × 12–15 reps',
        target: 'Gastrocnemius',
        steps: [
          'Position yourself in a leg press machine with the balls of your feet near the bottom edge of the sled.',
          'Keep your knees softly unlocked (never hyperextended) and heels hanging off.',
          'Extend your ankles to press the sled upward and squeeze at full extension.',
          'Slowly allow your heels to travel back for a deep calf stretch.'
        ]
      },
      {
        id: 'calves-jump-rope',
        name: 'Jump Rope Skipping',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        setsReps: '4 sets × 60–90 sec',
        target: 'Calves & Conditioning',
        steps: [
          'Stay light on the balls of your feet with knees slightly bent.',
          'Use quick, elastic ankle rebounds rather than high knee jumps.',
          'Maintain a steady rhythm to build calf endurance and cardiovascular fitness.'
        ]
      }
    ]
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    subtitle: 'Anterior, Lateral & Posterior Delts',
    image: './images/SHOULDER.jpg',
    accent: '#6366f1',
    anatomy: [
      'The shoulder is a highly mobile ball-and-socket joint stabilized by multiple muscles and tendons.',
      'The deltoid has three distinct heads: anterior (front), lateral (side, creating shoulder width), and posterior (rear).',
      'Supporting muscles like the rotator cuff and upper trapezius maintain joint alignment and overhead stability.'
    ],
    proTip: 'Avoid shrugging your traps during lateral raises—think about pushing the dumbbells outward toward the walls rather than straight up.',
    exercises: [
      {
        id: 'shoulders-ohp',
        name: 'Overhead Press',
        equipment: 'Barbell / Dumbbells',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 6–10 reps',
        target: 'Anterior Delts & Triceps',
        steps: [
          'Stand or sit upright holding a barbell or dumbbells just above shoulder height.',
          'Brace your core and glutes so your lower back stays neutral.',
          'Press the weight overhead until your arms are fully extended and biceps align near your ears.',
          'Lower the weight back to shoulder height with control.'
        ]
      },
      {
        id: 'shoulders-lateral-raise',
        name: 'Dumbbell Lateral Raises',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '4 sets × 12–15 reps',
        target: 'Lateral (Side) Deltoids',
        steps: [
          'Hold a dumbbell in each hand at your sides with a slight bend in your elbows.',
          'Lead with your elbows and raise the dumbbells out to the sides until shoulder height.',
          'Lower slowly over 2–3 seconds without letting momentum take over.',
          'Essential for building broader, 3D capped shoulders.'
        ]
      },
      {
        id: 'shoulders-rear-fly',
        name: 'Incline Rear Delt Flyes',
        equipment: 'Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        target: 'Posterior (Rear) Delts',
        steps: [
          'Lie chest-down on a low incline bench holding light dumbbells.',
          'Let your arms hang straight down, then sweep the dumbbells out to the sides.',
          'Avoid slamming your shoulder blades together too early—focus on sweeping out wide.',
          'Balances front-heavy pressing work and improves shoulder posture.'
        ]
      }
    ]
  },
  {
    id: 'glutes',
    name: 'Glutes',
    subtitle: 'Maximus, Medius & Minimus',
    image: './images/glute2.jpg',
    accent: '#8b5cf6',
    anatomy: [
      'The gluteal group consists of three muscles: gluteus maximus, gluteus medius, and gluteus minimus.',
      'The gluteus maximus is the largest and strongest muscle in the human body, driving hip extension and athletic power.',
      'The medius and minimus stabilize the pelvis during walking, running, and single-leg exercises.'
    ],
    proTip: 'Combine a stretched-position movement (like deep squats or lunges) with a shortened-position movement (like hip thrusts) for complete glute growth.',
    exercises: [
      {
        id: 'glutes-squats',
        name: 'Barbell or Goblet Squats',
        equipment: 'Barbell / Dumbbells',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 8–10 reps',
        target: 'Glutes, Quads & Core',
        steps: [
          'Stand with feet shoulder-width apart and toes turned slightly outward.',
          'Sit your hips back and down as if lowering into a chair, keeping your chest tall and knees tracking over toes.',
          'Reach at least parallel depth, then drive through your mid-foot and heels to stand tall.',
          'Builds total lower-body strength and glute hypertrophy.'
        ]
      },
      {
        id: 'glutes-hip-thrust',
        name: 'Barbell Hip Thrusts',
        equipment: 'Barbell / Dumbbells',
        difficulty: 'Intermediate',
        setsReps: '4 sets × 8–12 reps',
        target: 'Gluteus Maximus',
        steps: [
          'Sit on the floor with your upper back resting across a sturdy bench edge.',
          'Place a padded barbell or dumbbell securely across your hip crease.',
          'Drive through your heels to lift your hips until torso and thighs form a straight tabletop.',
          'Squeeze your glutes hard for 1 second at the top without hyperextending your lower back.'
        ]
      },
      {
        id: 'glutes-bridges',
        name: 'Glute Bridges',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15–20 reps',
        target: 'Glutes & Hip Stability',
        steps: [
          'Lie on your back with knees bent and feet flat on the floor hip-width apart.',
          'Press through your heels to elevate your hips into a straight line from shoulders to knees.',
          'Hold at the top for a squeeze, then lower slowly.',
          'Ideal for warm-ups, beginners, or high-rep bodyweight finishers.'
        ]
      }
    ]
  },
  {
    id: 'teres',
    name: 'Teres & Upper Back',
    subtitle: 'Teres Major, Minor & Rear Chain',
    image: './images/teres.jpg',
    accent: '#0284c7',
    anatomy: [
      'The teres muscles are two crucial muscles in the upper back and shoulder blade region: teres major and teres minor.',
      'The teres major runs along the outer edge of the scapula to the humerus, assisting the lats in pulling the arm down and back (creating upper-back V-taper width).',
      'The teres minor is a rotator cuff muscle right above it that externally rotates and stabilizes the shoulder.'
    ],
    proTip: 'Initiate every pull by depressing and retracting your shoulder blades before bending your elbows—this stops your biceps from stealing the work.',
    exercises: [
      {
        id: 'teres-rows',
        name: 'Chest-Supported & Cable Rows',
        equipment: 'Cable / Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3–4 sets × 10–12 reps',
        target: 'Teres Major, Rhomboids & Lats',
        steps: [
          'Set up on a seated cable row or dumbbell row bench with a neutral spine.',
          'Pull the handles toward your lower ribcage while driving your elbows back.',
          'Pause and squeeze your shoulder blades together for 1 second.',
          'Let your shoulder blades protract slightly on the stretch for full upper-back activation.'
        ]
      },
      {
        id: 'teres-lat-pulldown',
        name: 'Wide-Grip Lat Pulldowns',
        equipment: 'Cable / Gym',
        difficulty: 'Beginner',
        setsReps: '3–4 sets × 10–12 reps',
        target: 'Teres Major & Latissimus Dorsi',
        steps: [
          'Grip the pulldown bar slightly wider than shoulder-width with palms facing forward.',
          'Lean back slightly and pull the bar smoothly toward your upper collarbone.',
          'Focus on driving your elbows down toward your hips rather than pulling with your hands.',
          'Control the bar back up to a full overhead stretch.'
        ]
      },
      {
        id: 'teres-external-rotation',
        name: 'External Rotation Work',
        equipment: 'Bodyweight / Dumbbells',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15 reps/side',
        target: 'Teres Minor & Rotator Cuff',
        steps: [
          'Keep your elbow pinned to your side bent at 90 degrees holding a light dumbbell or band.',
          'Rotate your forearm outward away from your body while keeping your elbow still.',
          'Return slowly to the starting position to fortify shoulder stability.'
        ]
      },
      {
        id: 'teres-face-pulls',
        name: 'Rope Face Pulls',
        equipment: 'Cable / Gym',
        difficulty: 'Beginner',
        setsReps: '3 sets × 15 reps',
        target: 'Teres Minor, Rear Delts & Mid Traps',
        steps: [
          'Attach a rope to a cable pulley at upper-chest to eye level.',
          'Pull the rope directly toward your forehead while pulling the ends apart.',
          'Keep your elbows high and finish with thumbs pointing backward (external rotation).'
        ]
      }
    ]
  },
  {
    id: 'triceps',
    name: 'Triceps',
    subtitle: 'Lateral, Medial & Long Heads',
    image: './images/tri.jpg',
    accent: '#0ea5e9',
    anatomy: [
      'The triceps brachii sits on the back of the upper arm and makes up roughly two-thirds of total upper-arm mass.',
      'It comprises three heads: the lateral head (outer horseshoe), medial head (lower stability), and long head (inner/back mass crossing the shoulder joint).',
      'All three heads converge onto the olecranon process of the ulna to extend the elbow.'
    ],
    proTip: 'Include at least one overhead tricep extension movement—stretching the shoulder puts the massive long head under maximum tension.',
    exercises: [
      {
        id: 'triceps-close-grip',
        name: 'Close-Grip Bench Press',
        equipment: 'Barbell',
        difficulty: 'Intermediate',
        setsReps: '3–4 sets × 8–10 reps',
        target: 'All Three Tricep Heads',
        steps: [
          'Lie on a flat bench and grip the barbell roughly shoulder-width apart (not overly narrow to protect wrists).',
          'Lower the bar to your lower chest while keeping your elbows tucked close to your ribs.',
          'Press forcefully back up to lockout, focusing on tricep contraction.'
        ]
      },
      {
        id: 'triceps-skull-crushers',
        name: 'Skull Crushers (EZ Bar / DB)',
        equipment: 'Barbell / Dumbbells',
        difficulty: 'Intermediate',
        setsReps: '3 sets × 10–12 reps',
        target: 'Long & Medial Heads',
        steps: [
          'Lie flat on a bench holding an EZ bar or dumbbells directly above your eyes/forehead.',
          'Angle your upper arms slightly back behind vertical to keep constant tension.',
          'Bend only at the elbows to lower the weight smoothly past your forehead.',
          'Extend your elbows back to the starting angle without flaring them wide.'
        ]
      },
      {
        id: 'triceps-rope-pushdown',
        name: 'Tricep Rope Pushdowns',
        equipment: 'Cable / Gym',
        difficulty: 'Beginner',
        setsReps: '3 sets × 12–15 reps',
        target: 'Lateral Head',
        steps: [
          'Attach a rope handle to a high cable pulley and stand tall with elbows pinned at your sides.',
          'Extend your elbows to push the rope down, flaring the rope ends apart at the bottom.',
          'Hold the lockout for 1 second before letting your forearms rise smoothly.'
        ]
      }
    ]
  }
];

export const DIET_PLANS = [
  {
    id: 'lean-bulk',
    title: 'Lean Muscle Gain',
    tag: 'Hypertrophy Surplus (+300 kcal)',
    calories: '2,750 – 3,000 kcal',
    macros: { protein: '185g (27%)', carbs: '355g (50%)', fats: '72g (23%)' },
    description: 'Clean caloric surplus paired with high peri-workout carbohydrates to fuel progressive overload while minimizing fat gain.',
    meals: [
      { time: 'Breakfast', name: 'Protein Oats & Berry Bowl', detail: '80g rolled oats, 1 scoop whey, 1 tbsp peanut butter, blueberries, chia seeds' },
      { time: 'Lunch', name: 'Grilled Chicken Rice Power Plate', detail: '180g chicken breast, 220g jasmine rice, roasted broccoli, 1 tsp olive oil' },
      { time: 'Pre-Workout', name: 'Banana & Greek Yogurt Toast', detail: '2 slices sourdough, 150g 0% Greek yogurt, 1 sliced banana, honey drizzle' },
      { time: 'Dinner', name: 'Herb Salmon & Sweet Potato', detail: '170g salmon fillet, 250g baked sweet potato, steamed asparagus & lemon' }
    ]
  },
  {
    id: 'fat-loss',
    title: 'Athletic Fat Loss',
    tag: 'High-Protein Deficit (-450 kcal)',
    calories: '1,950 – 2,150 kcal',
    macros: { protein: '190g (38%)', carbs: '180g (36%)', fats: '58g (26%)' },
    description: 'High satiety, high-protein nutrition engineered to preserve lean muscle tissue and strength during a fat-loss phase.',
    meals: [
      { time: 'Breakfast', name: 'Egg White & Veggie Scramble', detail: '3 whole eggs + 150ml egg whites, spinach, bell peppers, 1 slice whole-grain toast' },
      { time: 'Lunch', name: 'Mediterranean Turkey Bowl', detail: '180g lean ground turkey, cucumber-tomato salad, 120g quinoa, tzatziki' },
      { time: 'Snack', name: 'Whey Shake & Apple', detail: '1.5 scoops whey isolate with cold water + 1 crisp medium apple' },
      { time: 'Dinner', name: 'Garlic Chicken & Cauliflower Mash', detail: '200g grilled chicken breast, garlic cauliflower mash, sautéed green beans' }
    ]
  },
  {
    id: 'maintenance',
    title: 'Performance Recomp',
    tag: 'Maintenance Balance',
    calories: '2,350 – 2,550 kcal',
    macros: { protein: '175g (29%)', carbs: '270g (45%)', fats: '70g (26%)' },
    description: 'Steady maintenance fuel to support body recomposition, gym consistency, and strong recovery across 4–5 training days.',
    meals: [
      { time: 'Breakfast', name: 'Smoked Salmon Avocado Eggs', detail: '3 poached eggs, 80g smoked salmon, half avocado, 2 slices rye toast' },
      { time: 'Lunch', name: 'Lean Beef & Jasmine Stir-Fry', detail: '160g flank steak strips, mixed stir-fry veggies, 180g rice, low-sodium tamari' },
      { time: 'Snack', name: 'Cottage Cheese & Pineapple', detail: '200g low-fat cottage cheese, 100g pineapple chunks, 15g almonds' },
      { time: 'Dinner', name: 'Baked Cod & Herb Couscous', detail: '200g white fish or tofu, 150g cooked couscous, roasted zucchini' }
    ]
  }
];

export const RECIPES = [
  {
    id: 'protein-pancakes',
    title: 'Double-Chocolate Whey Pancakes',
    category: 'Breakfast',
    prepTime: '12 mins',
    calories: 440,
    protein: 42,
    carbs: 46,
    fats: 9,
    ingredients: [
      '60g oat flour (blended rolled oats)',
      '1.5 scoops chocolate whey protein',
      '120ml egg whites + 100ml unsweetened almond milk',
      '1/2 ripe banana mashed & 1 tsp baking powder'
    ],
    steps: [
      'Whisk oat flour, whey, baking powder, and cocoa until smooth.',
      'Fold in mashed banana, egg whites, and almond milk until a thick batter forms.',
      'Cook on a lightly sprayed non-stick skillet over medium-low heat for 2 mins per side.'
    ]
  },
  {
    id: 'chipotle-chicken-bowl',
    title: 'Smoky Chipotle Chicken Burrito Bowl',
    category: 'High-Protein Meal',
    prepTime: '20 mins',
    calories: 590,
    protein: 52,
    carbs: 58,
    fats: 15,
    ingredients: [
      '200g chicken breast seasoned with smoked paprika & cumin',
      '160g cooked basmati or cilantro-lime rice',
      '80g black beans, sweet corn, pico de gallo',
      '40g 0% Greek yogurt + lime juice crema'
    ],
    steps: [
      'Sear seasoned chicken breast 5–6 minutes per side until internal temp hits 74°C (165°F), then slice.',
      'Layer warm cilantro-lime rice, black beans, corn, and fresh salsa in a bowl.',
      'Top with sliced chicken and lime Greek yogurt crema.'
    ]
  },
  {
    id: 'paneer-tikka-wrap',
    title: 'High-Protein Spiced Paneer / Tofu Wrap',
    category: 'Vegetarian',
    prepTime: '15 mins',
    calories: 510,
    protein: 36,
    carbs: 44,
    fats: 19,
    ingredients: [
      '160g low-fat paneer or extra-firm tofu cubes',
      '60g thick Greek yogurt marinade with turmeric, chili, garam masala',
      '1 high-protein whole-wheat tortilla wrap',
      'Shredded red cabbage, mint chutney, sliced onion'
    ],
    steps: [
      'Coat paneer or tofu in spiced yogurt marinade and air-fry or pan-sear until crisp edges form.',
      'Warm the wrap on a dry skillet for 20 seconds.',
      'Assemble with mint chutney, crisp veggies, and hot tikka cubes; roll tightly.'
    ]
  },
  {
    id: 'overnight-pro-oats',
    title: 'Peanut Butter Espresso Overnight Oats',
    category: 'Pre-Workout',
    prepTime: '5 mins (+ chill)',
    calories: 470,
    protein: 35,
    carbs: 52,
    fats: 13,
    ingredients: [
      '65g rolled oats & 1 tbsp chia seeds',
      '1 scoop vanilla whey or casein protein',
      '180ml milk + 1 shot cooled espresso',
      '1 tbsp natural peanut butter'
    ],
    steps: [
      'Stir oats, chia, protein powder, milk, and espresso in a mason jar until lump-free.',
      'Swirl peanut butter on top, seal, and refrigerate at least 4 hours or overnight.',
      'Grab and eat cold before an early morning training session.'
    ]
  }
];
