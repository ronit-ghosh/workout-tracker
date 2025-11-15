import { WorkoutData, Exercise, WorkoutSet } from "./types";

const DEFAULT_EXERCISES: Exercise[] = [
  { id: "1", name: "Bench Press", icon: "💪" },
  { id: "2", name: "Squats", icon: "🦵" },
  { id: "3", name: "Deadlifts", icon: "⚡" },
  { id: "4", name: "Pull-ups", icon: "🔝" },
];

const STORAGE_KEY = "workout-data";

export const getStoredData = (): WorkoutData => {
  if (typeof window === "undefined") {
    return { exercises: DEFAULT_EXERCISES, sets: [] };
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const initialData = { exercises: DEFAULT_EXERCISES, sets: [] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }

  return JSON.parse(stored);
};

export const saveData = (data: WorkoutData) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
};

export const addExercise = (exercise: Exercise) => {
  const data = getStoredData();
  data.exercises.push(exercise);
  saveData(data);
  return data;
};

export const deleteExercise = (exerciseId: string) => {
  const data = getStoredData();
  data.exercises = data.exercises.filter((e) => e.id !== exerciseId);
  saveData(data);
  return data;
};

export const addWorkoutSet = (set: WorkoutSet) => {
  const data = getStoredData();
  data.sets.push(set);
  saveData(data);
  return data;
};

export const deleteWorkoutSet = (setId: string) => {
  const data = getStoredData();
  data.sets = data.sets.filter((s) => s.id !== setId);
  saveData(data);
  return data;
};

export const updateWorkoutSet = (setId: string, updates: Partial<WorkoutSet>) => {
  const data = getStoredData();
  const setIndex = data.sets.findIndex((s) => s.id === setId);
  if (setIndex !== -1) {
    data.sets[setIndex] = { ...data.sets[setIndex], ...updates };
    saveData(data);
  }
  return data;
};

export const getDayWorkouts = (date: string): WorkoutSet[] => {
  const data = getStoredData();
  return data.sets.filter((set) => set.date === date);
};

export const exportData = (): string => {
  const data = getStoredData();
  return JSON.stringify(data, null, 2);
};
