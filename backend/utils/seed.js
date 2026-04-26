import WorkoutLibrary from "../models/WorkoutLibrary.js";
import Challenge from "../models/Challenge.js";

const workouts = [
  { title: "Push-Up Mastery", description: "Complete push-up program from beginner to advanced variations.", category: "strength", difficulty: "beginner", duration_minutes: 20 },
  { title: "HIIT Cardio Blast", description: "High-intensity interval training for maximum calorie burn.", category: "cardio", difficulty: "intermediate", duration_minutes: 30 },
  { title: "Morning Yoga Flow", description: "Start your day with gentle stretches and sun salutations.", category: "yoga", difficulty: "beginner", duration_minutes: 25 },
  { title: "Core Crusher", description: "Intense ab and core workout for a stronger midsection.", category: "strength", difficulty: "advanced", duration_minutes: 20 },
  { title: "Guided Meditation", description: "Calm your mind with this guided breathing meditation.", category: "meditation", difficulty: "beginner", duration_minutes: 15 },
  { title: "Full Body Strength", description: "Compound movements targeting all major muscle groups.", category: "strength", difficulty: "intermediate", duration_minutes: 45 },
  { title: "Stress Relief Yoga", description: "Relaxing yoga poses designed to release tension and stress.", category: "yoga", difficulty: "beginner", duration_minutes: 30 },
  { title: "Tabata Training", description: "Four-minute rounds of intense exercise with short rest.", category: "cardio", difficulty: "advanced", duration_minutes: 25 },
  { title: "Deep Sleep Meditation", description: "Guided body scan meditation for restful sleep.", category: "meditation", difficulty: "beginner", duration_minutes: 20 },
  { title: "Flexibility Challenge", description: "30-day stretching program for full body flexibility.", category: "yoga", difficulty: "intermediate", duration_minutes: 20 },
  { title: "Dumbbell Power", description: "Build muscle with essential dumbbell exercises.", category: "strength", difficulty: "intermediate", duration_minutes: 40 },
  { title: "Mindful Breathing", description: "Learn box breathing and 4-7-8 techniques for anxiety relief.", category: "meditation", difficulty: "beginner", duration_minutes: 10 },
];

const challenges = [
  { title: "30-Day Water Challenge", description: "Drink 8 glasses of water every day for 30 days.", challenge_type: "hydration", target_value: 30, end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), points_reward: 500 },
  { title: "10K Steps Daily", description: "Walk 10,000 steps every day for a week.", challenge_type: "fitness", target_value: 7, end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), points_reward: 200 },
  { title: "Meditation Streak", description: "Meditate for at least 10 minutes daily for 2 weeks.", challenge_type: "mental", target_value: 14, end_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), points_reward: 300 },
  { title: "Workout Warrior", description: "Complete 20 workouts in 30 days.", challenge_type: "fitness", target_value: 20, end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), points_reward: 750 },
];

export async function seedDatabase() {
  const workoutCount = await WorkoutLibrary.countDocuments();
  if (workoutCount === 0) {
    await WorkoutLibrary.insertMany(workouts);
    console.log("Seeded workout library");
  }

  const challengeCount = await Challenge.countDocuments();
  if (challengeCount === 0) {
    await Challenge.insertMany(challenges);
    console.log("Seeded challenges");
  }
}
