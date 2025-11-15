export interface Exercise {
  id: string;
  name: string;
  icon: string;
}

export interface WorkoutSet {
  id: string;
  exerciseId: string;
  exerciseName: string;
  weight: number;
  reps: number;
  duration: number; // in minutes
  date: string; // YYYY-MM-DD
}

export interface WorkoutData {
  exercises: Exercise[];
  sets: WorkoutSet[];
}
