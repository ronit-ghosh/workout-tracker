"use client";

import { Trash2, Edit2 } from "lucide-react";
import { WorkoutSet } from "@/lib/types";
import { deleteWorkoutSet } from "@/lib/storage";
import { Button } from "./ui/button";

interface WorkoutListProps {
  workouts: WorkoutSet[];
  onWorkoutDeleted: () => void;
  onEditWorkout: (workout: WorkoutSet) => void;
}

export function WorkoutList({
  workouts,
  onWorkoutDeleted,
  onEditWorkout,
}: WorkoutListProps) {
  const handleDelete = (id: string) => {
    deleteWorkoutSet(id);
    onWorkoutDeleted();
  };

  if (workouts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No workouts logged for this day
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {workouts.map((workout) => (
        <div
          key={workout.id}
          className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="sm:text-xl text-base">
                {workout.exerciseName}
              </span>
            </div>
            <div className="sm:text-sm text-xs text-muted-foreground space-x-3">
              <span>{workout.weight} kg</span>
              <span>{workout.reps} reps</span>
              <span>{workout.duration} min</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => onEditWorkout(workout)}
              aria-label="Edit workout"
            >
              <Edit2 size={18} className="text-muted-foreground" />
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleDelete(workout.id)}
              aria-label="Delete workout"
            >
              <Trash2 size={18} className="dark:text-red-500" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
