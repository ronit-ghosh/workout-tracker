"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { updateWorkoutSet } from "@/lib/storage";
import { WorkoutSet, Exercise } from "@/lib/types";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

interface EditWorkoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  workout: WorkoutSet | null;
  exercises: Exercise[];
  onWorkoutUpdated: () => void;
}

export function EditWorkoutModal({
  isOpen,
  onClose,
  workout,
  exercises,
  onWorkoutUpdated,
}: EditWorkoutModalProps) {
  const [weight, setWeight] = useState(workout?.weight.toString() || "0");
  const [reps, setReps] = useState(workout?.reps.toString() || "10");
  const [duration, setDuration] = useState(workout?.duration.toString() || "5");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workout) return;

    updateWorkoutSet(workout.id, {
      weight: parseFloat(weight) || 0,
      reps: parseInt(reps) || 0,
      duration: parseInt(duration) || 0,
    });

    onWorkoutUpdated();
    onClose();
  };

  if (!isOpen || !workout) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card border border-border rounded-lg p-6 max-w-sm w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Edit Workout</h2>
          <Button variant="outline" size="icon-sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-sm text-muted-foreground mb-4">
            {workout.exerciseName}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <Label
                htmlFor="weight"
                className="block text-sm font-medium mb-2"
              >
                Weight
              </Label>
              <div className="flex gap-1">
                <Input
                  id="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
                <span className="flex items-center text-sm text-muted-foreground">
                  kg
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="reps" className="block text-sm font-medium mb-2">
                Reps
              </Label>
              <Input
                id="reps"
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="min" className="block text-sm font-medium mb-2">
                Min
              </Label>
              <Input
                id="min"
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              variant="secondary"
              size="lg"
              type="button"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button size="lg" type="submit" className="flex-1">
              Save
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
