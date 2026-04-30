
export enum MuscleGroup {
  Shoulder = "Shoulder",
  Back = "Back",
  Chest = "Chest",
  Legs = "Legs",
  Biceps = "Biceps",
  Triceps = "Triceps",
  Forearms = "Forearms",
  Abs = "Abs (Core)"
}

export interface Exercise {
  name: string;
  target: string;
  sets: string;
  reps: string;
  rest: string;
  execution: string[];
  breathing: string;
  mistakes: string[];
  videoUrl: string; // YouTube embed ID
  alternatives?: Exercise[];
}

export interface WorkoutDay {
  day: number;
  title: MuscleGroup;
  description: string;
  warmUp: {
    duration: string;
    exercises: string[];
    importance: string;
  };
  mainWorkout: Exercise[];
  finisher: {
    name: string;
    description: string;
    beginnerAlt?: string;
  };
  coolDown: {
    stretches: string[];
    recoveryTips: string[];
  };
  safetyTips: string[];
  nutrition: {
    pre: string;
    post: string;
    hydration: string;
  };
  motivation: string;
}

export interface CalorieEntry {
  id: string;
  name: string;
  amount: number;
  protein: number;
  carbs: number;
  fats: number;
  type: 'fuel' | 'burn';
  timestamp: number;
}
