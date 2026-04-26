import express from "express";
import AiPlan from "../models/AiPlan.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

function calculateDietMetrics(form) {
  const { age, gender, height_cm, weight_kg, goal, activity_level } = form;
  let bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age;
  bmr += gender === "male" ? 5 : -161;
  const multipliers = { sedentary: 1.2, moderate: 1.55, active: 1.725 };
  const tdee = Math.round(bmr * (multipliers[activity_level] || 1.2));
  const goalAdjust = { fat_loss: -500, muscle_gain: 300, maintenance: 0 };
  const targetCalories = Math.round(tdee + (goalAdjust[goal] || 0));
  let proteinPct = 0.25,
    carbsPct = 0.5,
    fatPct = 0.25;
  if (goal === "fat_loss") {
    proteinPct = 0.35;
    carbsPct = 0.35;
    fatPct = 0.3;
  } else if (goal === "muscle_gain") {
    proteinPct = 0.3;
    carbsPct = 0.45;
    fatPct = 0.25;
  }
  return {
    bmr: Math.round(bmr),
    tdee,
    target_calories: targetCalories,
    protein_g: Math.round((targetCalories * proteinPct) / 4),
    carbs_g: Math.round((targetCalories * carbsPct) / 4),
    fat_g: Math.round((targetCalories * fatPct) / 9),
  };
}

// Local rule-based 7-day diet plan generator (no external AI)
function buildDietPlan(form) {
  const metrics = calculateDietMetrics(form);
  const mealsPerDay = form.meals_per_day || 4;

  const mealNamesByCount = {
    3: ["Breakfast", "Lunch", "Dinner"],
    4: ["Breakfast", "Lunch", "Snack", "Dinner"],
    5: ["Breakfast", "Snack", "Lunch", "Snack 2", "Dinner"],
    6: ["Breakfast", "Snack", "Lunch", "Snack 2", "Dinner", "Late Snack"],
  };

  const mealNames = mealNamesByCount[mealsPerDay] || mealNamesByCount[4];

  const baseRecipes = {
    veg: [
      {
        meal: "Breakfast",
        recipe_name: "Greek Yogurt Parfait with Berries & Oats",
        ingredients: [
          { item: "low-fat Greek yogurt", amount: "200g" },
          { item: "rolled oats", amount: "40g" },
          { item: "mixed berries", amount: "80g" },
          { item: "honey", amount: "1 tsp" },
        ],
        instructions: [
          "Layer yogurt, oats, and berries in a bowl or jar.",
          "Drizzle honey on top and mix before eating.",
        ],
      },
      {
        meal: "Lunch",
        recipe_name: "Lentil & Veggie Power Bowl",
        ingredients: [
          { item: "cooked lentils", amount: "120g" },
          { item: "quinoa", amount: "60g (dry)" },
          { item: "mixed vegetables", amount: "150g" },
          { item: "olive oil", amount: "1 tbsp" },
        ],
        instructions: [
          "Cook quinoa according to package instructions.",
          "Sauté vegetables in a pan with a little oil or water.",
          "Combine lentils, quinoa, and vegetables in a bowl and drizzle with olive oil.",
        ],
      },
      {
        meal: "Dinner",
        recipe_name: "Paneer & Vegetable Stir-Fry with Rice",
        ingredients: [
          { item: "paneer (low-fat if available)", amount: "120g" },
          { item: "mixed stir-fry vegetables", amount: "150g" },
          { item: "olive or canola oil", amount: "1 tbsp" },
          { item: "cooked rice", amount: "150g" },
          { item: "soy sauce (low sodium)", amount: "1 tbsp" },
        ],
        instructions: [
          "Heat oil in a pan and sauté paneer cubes until lightly browned.",
          "Add vegetables and stir-fry until tender-crisp.",
          "Stir in soy sauce and serve over cooked rice.",
        ],
      },
      {
        meal: "Snack",
        recipe_name: "Fruit & Nut Mix",
        ingredients: [
          { item: "almonds", amount: "15g" },
          { item: "walnuts", amount: "15g" },
          { item: "apple", amount: "1 small" },
        ],
        instructions: ["Slice the apple and serve with mixed nuts."],
      },
    ],
    "non-veg": [
      {
        meal: "Breakfast",
        recipe_name: "Egg & Veggie Scramble with Toast",
        ingredients: [
          { item: "eggs", amount: "2 whole" },
          { item: "egg whites", amount: "2" },
          { item: "mixed vegetables", amount: "80g" },
          { item: "whole grain bread", amount: "1–2 slices" },
        ],
        instructions: [
          "Whisk eggs and egg whites in a bowl.",
          "Sauté vegetables in a pan, then add eggs and scramble.",
          "Serve with toasted whole grain bread.",
        ],
      },
      {
        meal: "Lunch",
        recipe_name: "Grilled Chicken, Rice & Veggies",
        ingredients: [
          { item: "chicken breast", amount: "140g" },
          { item: "cooked rice", amount: "150g" },
          { item: "mixed vegetables", amount: "150g" },
        ],
        instructions: [
          "Season chicken and grill or pan-cook.",
          "Steam or sauté vegetables.",
          "Serve chicken with rice and vegetables on the side.",
        ],
      },
      {
        meal: "Dinner",
        recipe_name: "Salmon, Potatoes & Greens",
        ingredients: [
          { item: "salmon fillet", amount: "130g" },
          { item: "baby potatoes", amount: "150g" },
          { item: "leafy greens (spinach/lettuce)", amount: "60g" },
          { item: "olive oil", amount: "1 tbsp" },
        ],
        instructions: [
          "Bake or pan-sear salmon until cooked through.",
          "Boil or roast potatoes.",
          "Serve salmon and potatoes with a side salad dressed with olive oil.",
        ],
      },
      {
        meal: "Snack",
        recipe_name: "Protein Shake & Banana",
        ingredients: [
          { item: "whey or pea protein powder", amount: "1 scoop" },
          { item: "water or low-fat milk", amount: "250ml" },
          { item: "banana", amount: "1 medium" },
        ],
        instructions: ["Blend protein powder with liquid, serve with banana on the side."],
      },
    ],
    vegan: [
      {
        meal: "Breakfast",
        recipe_name: "Overnight Oats with Peanut Butter",
        ingredients: [
          { item: "rolled oats", amount: "50g" },
          { item: "soy or almond milk", amount: "200ml" },
          { item: "peanut butter", amount: "1 tbsp" },
          { item: "chia seeds", amount: "1 tbsp" },
        ],
        instructions: [
          "Combine oats, plant milk, chia seeds, and peanut butter in a jar.",
          "Refrigerate overnight and stir before serving.",
        ],
      },
      {
        meal: "Lunch",
        recipe_name: "Chickpea & Quinoa Buddha Bowl",
        ingredients: [
          { item: "cooked chickpeas", amount: "120g" },
          { item: "quinoa", amount: "60g (dry)" },
          { item: "mixed vegetables", amount: "150g" },
          { item: "tahini", amount: "1 tbsp" },
        ],
        instructions: [
          "Cook quinoa according to package instructions.",
          "Arrange quinoa, chickpeas, and veggies in a bowl.",
          "Drizzle with tahini and season to taste.",
        ],
      },
      {
        meal: "Dinner",
        recipe_name: "Tofu Stir-Fry with Brown Rice",
        ingredients: [
          { item: "firm tofu", amount: "140g" },
          { item: "mixed stir-fry vegetables", amount: "150g" },
          { item: "brown rice", amount: "150g cooked" },
          { item: "soy sauce (low sodium)", amount: "1 tbsp" },
        ],
        instructions: [
          "Press and cube tofu, then pan-fry until golden.",
          "Add vegetables and stir-fry until tender-crisp.",
          "Stir in soy sauce and serve over brown rice.",
        ],
      },
      {
        meal: "Snack",
        recipe_name: "Hummus & Veggie Sticks",
        ingredients: [
          { item: "hummus", amount: "60g" },
          { item: "carrot sticks", amount: "1 medium carrot" },
          { item: "cucumber sticks", amount: "1/2 cucumber" },
        ],
        instructions: ["Slice vegetables into sticks and serve with hummus."],
      },
    ],
  };

  const dietKey = baseRecipes[form.diet_preference] ? form.diet_preference : "non-veg";
  const recipesForDiet = baseRecipes[dietKey];

  const perMealCalories = Math.round(metrics.target_calories / mealNames.length);
  const perMealProtein = Math.round(metrics.protein_g / mealNames.length);
  const perMealCarbs = Math.round(metrics.carbs_g / mealNames.length);
  const perMealFat = Math.round(metrics.fat_g / mealNames.length);

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const days = daysOfWeek.map((dayName, dayIndex) => {
    const meals = mealNames.map((name, i) => {
      const matching = recipesForDiet.find((r) => r.meal === name) || recipesForDiet[i % recipesForDiet.length];
      return {
        meal: name,
        recipe_name: matching.recipe_name,
        calories: perMealCalories,
        protein_g: perMealProtein,
        carbs_g: perMealCarbs,
        fat_g: perMealFat,
        fiber_g: 6,
        prep_time_min: 10 + (i % 3) * 5,
        cook_time_min: name === "Snack" ? 0 : 10 + ((dayIndex + i) % 3) * 5,
        servings: 1,
        ingredients: matching.ingredients,
        instructions: matching.instructions,
        tips:
          name === "Breakfast"
            ? "If you train in the morning, keep this meal 60–90 minutes before your workout."
            : name === "Dinner"
            ? "Have this meal 2–3 hours before bed to support recovery."
            : "",
      };
    });

    const daily_totals = {
      calories: perMealCalories * meals.length,
      protein_g: perMealProtein * meals.length,
      carbs_g: perMealCarbs * meals.length,
      fat_g: perMealFat * meals.length,
    };

    return { day: dayName, meals, daily_totals };
  });

  const grocerySet = new Set();
  days.forEach((d) => {
    d.meals.forEach((m) => {
      (m.ingredients || []).forEach((ing) => {
        grocerySet.add(`${ing.amount} ${ing.item}`);
      });
    });
  });

  return {
    title: `${
      form.goal === "fat_loss" ? "Fat Loss" : form.goal === "muscle_gain" ? "Muscle Gain" : "Balanced"
    } ${dietKey === "non-veg" ? "Macro" : dietKey === "veg" ? "Vegetarian" : "Vegan"} Plan`,
    daily_calories: metrics.target_calories,
    macro_targets: {
      calories: metrics.target_calories,
      protein_g: metrics.protein_g,
      carbs_g: metrics.carbs_g,
      fat_g: metrics.fat_g,
    },
    days,
    grocery_list: Array.from(grocerySet),
    notes:
      "This 7-day plan is generated from simple, whole-food based templates and macro targets. You can swap similar foods and adjust portion sizes slightly while keeping daily calories and protein close to the targets.",
  };
}

// Local rule-based workout plan generator (weekly split, no external AI)
function buildWorkoutPlan(form) {
  const { days_per_week, experience, goal, workout_duration, equipment } = form;

  let split_type = "Full Body";
  if (days_per_week >= 5) split_type = "Push/Pull/Legs";
  else if (days_per_week === 4) split_type = "Upper/Lower";

  const baseDuration = workout_duration || 45;

  const exerciseLibrary = {
    full_gym: {
      push: [
        { name: "Barbell Bench Press", target_muscle: "Chest" },
        { name: "Incline Dumbbell Press", target_muscle: "Upper Chest" },
        { name: "Overhead Shoulder Press", target_muscle: "Shoulders" },
        { name: "Cable Triceps Pushdown", target_muscle: "Triceps" },
      ],
      pull: [
        { name: "Barbell Row", target_muscle: "Back" },
        { name: "Lat Pulldown", target_muscle: "Lats" },
        { name: "Seated Cable Row", target_muscle: "Mid Back" },
        { name: "EZ-Bar Curl", target_muscle: "Biceps" },
      ],
      legs: [
        { name: "Barbell Back Squat", target_muscle: "Quads" },
        { name: "Romanian Deadlift", target_muscle: "Hamstrings" },
        { name: "Leg Press", target_muscle: "Quads/Glutes" },
        { name: "Calf Raise", target_muscle: "Calves" },
      ],
      full: [
        { name: "Back Squat", target_muscle: "Quads" },
        { name: "Bench Press", target_muscle: "Chest" },
        { name: "Barbell Row", target_muscle: "Back" },
        { name: "Overhead Press", target_muscle: "Shoulders" },
      ],
    },
    dumbbells: {
      push: [
        { name: "Dumbbell Bench Press", target_muscle: "Chest" },
        { name: "Dumbbell Shoulder Press", target_muscle: "Shoulders" },
        { name: "Dumbbell Fly", target_muscle: "Chest" },
        { name: "Overhead Dumbbell Triceps Extension", target_muscle: "Triceps" },
      ],
      pull: [
        { name: "One-Arm Dumbbell Row", target_muscle: "Back" },
        { name: "Dumbbell Pullover", target_muscle: "Lats" },
        { name: "Reverse Fly", target_muscle: "Rear Delts" },
        { name: "Dumbbell Curl", target_muscle: "Biceps" },
      ],
      legs: [
        { name: "Dumbbell Squat", target_muscle: "Quads/Glutes" },
        { name: "Dumbbell Romanian Deadlift", target_muscle: "Hamstrings" },
        { name: "Dumbbell Lunge", target_muscle: "Quads/Glutes" },
        { name: "Standing Calf Raise", target_muscle: "Calves" },
      ],
      full: [
        { name: "Goblet Squat", target_muscle: "Quads" },
        { name: "Dumbbell Bench Press", target_muscle: "Chest" },
        { name: "One-Arm Dumbbell Row", target_muscle: "Back" },
        { name: "Dumbbell Shoulder Press", target_muscle: "Shoulders" },
      ],
    },
    home: {
      push: [
        { name: "Push-Up", target_muscle: "Chest" },
        { name: "Pike Push-Up", target_muscle: "Shoulders" },
        { name: "Bench/Chair Dip", target_muscle: "Triceps" },
      ],
      pull: [
        { name: "Inverted Row (table/rail)", target_muscle: "Back" },
        { name: "Backpack Row", target_muscle: "Lats" },
        { name: "Band Pull-Apart (if available)", target_muscle: "Upper Back" },
      ],
      legs: [
        { name: "Bodyweight Squat", target_muscle: "Quads" },
        { name: "Reverse Lunge", target_muscle: "Glutes/Hamstrings" },
        { name: "Glute Bridge", target_muscle: "Glutes" },
        { name: "Calf Raise on Step", target_muscle: "Calves" },
      ],
      full: [
        { name: "Squat", target_muscle: "Quads" },
        { name: "Push-Up", target_muscle: "Chest" },
        { name: "Hip Hinge (Good Morning)", target_muscle: "Hamstrings/Glutes" },
        { name: "Plank", target_muscle: "Core" },
      ],
    },
  };

  const libKey = exerciseLibrary[equipment] ? equipment : "home";
  const lib = exerciseLibrary[libKey];

  const baseSets = experience === "advanced" ? 4 : experience === "intermediate" ? 3 : 2;
  const baseReps = goal === "strength" ? "4-6" : goal === "fat_loss" ? "10-15" : "8-12";

  const days = [];
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  if (split_type === "Full Body") {
    for (let i = 0; i < days_per_week; i++) {
      const exercises = lib.full.map((ex) => ({
        name: ex.name,
        sets: baseSets,
        reps: baseReps,
        rest_seconds: goal === "fat_loss" ? 60 : 90,
        target_muscle: ex.target_muscle,
      }));

      days.push({
        day: daysOfWeek[i],
        focus: "Full Body",
        estimated_duration: baseDuration,
        exercises,
        progressive_overload:
          "When you can complete all sets at the top of the rep range with good form, increase the weight slightly or add 1–2 reps.",
      });
    }
  } else if (split_type === "Upper/Lower") {
    const pattern = ["Upper", "Lower", "Upper", "Lower"];
    for (let i = 0; i < days_per_week; i++) {
      const focus = pattern[i % pattern.length];
      const pool = focus === "Upper" ? [...lib.push, ...lib.pull] : lib.legs;

      const exercises = pool.slice(0, 5).map((ex) => ({
        name: ex.name,
        sets: baseSets,
        reps: baseReps,
        rest_seconds: goal === "fat_loss" ? 60 : 90,
        target_muscle: ex.target_muscle,
      }));

      days.push({
        day: daysOfWeek[i],
        focus,
        estimated_duration: baseDuration,
        exercises,
        progressive_overload:
          "Aim to add small amounts of weight or an extra rep every 1–2 weeks while keeping form strict.",
      });
    }
  } else {
    const pattern = ["Push", "Pull", "Legs", "Push", "Pull", "Legs"];
    for (let i = 0; i < days_per_week; i++) {
      const focus = pattern[i % pattern.length];
      let pool = lib.push;
      if (focus === "Pull") pool = lib.pull;
      if (focus === "Legs") pool = lib.legs;

      const exercises = pool.slice(0, 5).map((ex) => ({
        name: ex.name,
        sets: baseSets,
        reps: baseReps,
        rest_seconds: goal === "fat_loss" ? 60 : 90,
        target_muscle: ex.target_muscle,
      }));

      days.push({
        day: daysOfWeek[i],
        focus,
        estimated_duration: baseDuration,
        exercises,
        progressive_overload:
          "Progressively overload by adding small amounts of weight, extra reps, or an additional set over time while keeping 1–3 reps in reserve.",
      });
    }
  }

  return {
    title:
      goal === "fat_loss"
        ? "Fat Loss Strength & Conditioning Plan"
        : goal === "strength"
        ? "Progressive Strength Training Plan"
        : "Muscle & Hypertrophy Plan",
    split_type,
    days,
    notes:
      "This routine is generated from standard evidence-based templates. Warm up, focus on controlled form, and rest 1–3 minutes between working sets depending on exercise difficulty.",
  };
}

// Routes
router.post("/generate", authMiddleware, async (req, res) => {
  try {
    const { plan_type, form_data } = req.body;
    if (!plan_type || !["diet", "workout"].includes(plan_type)) {
      return res.status(400).json({ error: "Invalid plan_type" });
    }

    let planContent;
    if (plan_type === "diet") {
      planContent = buildDietPlan(form_data);
    } else {
      planContent = buildWorkoutPlan(form_data);
    }

    const plan = await AiPlan.create({ user_id: req.userId, plan_type, plan_content: planContent });
    res.json({ ...plan.toObject(), id: plan._id.toString() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const items = await AiPlan.find({ user_id: req.userId }).sort({ created_at: -1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const result = await AiPlan.findOneAndDelete({ _id: req.params.id, user_id: req.userId });
    if (!result) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

