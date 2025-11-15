"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { addWorkoutSet } from "@/lib/storage";
import { Exercise } from "@/lib/types";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Input } from "./ui/input";

interface WorkoutFormProps {
  isOpen: boolean;
  onClose: () => void;
  exercises: Exercise[];
  date: string;
  onWorkoutAdded: () => void;
}

export function WorkoutForm({
  isOpen,
  onClose,
  exercises,
  date,
  onWorkoutAdded,
}: WorkoutFormProps) {
  const [exerciseId, setExerciseId] = useState(exercises[0]?.id || "");
  const [weight, setWeight] = useState("0");
  const [reps, setReps] = useState("10");
  const [duration, setDuration] = useState("2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const exercise = exercises.find((ex) => ex.id === exerciseId);
    if (!exercise) return;

    addWorkoutSet({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`,
      exerciseId,
      exerciseName: exercise.name,
      weight: parseFloat(weight) || 0,
      reps: parseInt(reps) || 0,
      duration: parseInt(duration) || 0,
      date,
    });

    setWeight("0");
    setReps("10");
    setDuration("2");
    onWorkoutAdded();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card border border-border rounded-lg p-6 max-w-sm w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Add Workout</h2>
          <Button variant="outline" size="icon-sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="select-exercise" className="mb-2">
              Exercise
            </Label>
            <Select value={exerciseId} onValueChange={setExerciseId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an exercise" />
              </SelectTrigger>
              <SelectContent>
                {exercises.map((ex) => (
                  <SelectItem value={ex.id} key={ex.id}>
                    {ex.icon} {ex.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <Label id="weight">Weight</Label>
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
              <Label htmlFor="reps">Reps</Label>
              <Input
                id="reps"
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="min">Min</Label>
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
