"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Plus, Trash2 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { AddExerciseModal } from "@/components/add-exercise-modal";
import { getStoredData, deleteExercise } from "@/lib/storage";
import { Exercise } from "@/lib/types";
import { Button } from "@/components/ui/button";

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isAddExerciseOpen, setIsAddExerciseOpen] = useState(false);

  const loadExercises = () => {
    const data = getStoredData();
    setExercises(data.exercises);
  };

  useEffect(() => {
    loadExercises();
  }, []);

  const handleDeleteExercise = (id: string) => {
    deleteExercise(id);
    loadExercises();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Back to home"
            >
              <ChevronLeft size={24} />
            </Link>
            <h1 className="text-3xl font-bold">Exercises</h1>
          </div>
          <ThemeToggle />
        </div>

        {/* Add Exercise Button */}
        <div className="flex gap-2 mb-8">
          <Button
            size="lg"
            onClick={() => setIsAddExerciseOpen(true)}
            className="flex-1"
          >
            <Plus size={20} />
            Add Exercise
          </Button>
        </div>
        <div className="mt-8 border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-4">Available Exercises</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {exercises.map((exercise) => (
              <div
                key={exercise.id}
                className="relative p-3 bg-muted/50 rounded-lg text-center text-sm group"
              >
                <Button
                  variant="destructive"
                  size="icon-sm"
                  onClick={() => handleDeleteExercise(exercise.id)}
                  className="absolute top-1 right-1 border"
                  aria-label="Delete exercise"
                >
                  <Trash2 size={14} className="dark:text-red-500" />
                </Button>
                <div className="text-2xl mb-1">{exercise.icon}</div>
                <div className="text-xs text-muted-foreground">
                  {exercise.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Exercise Modal */}
      <AddExerciseModal
        isOpen={isAddExerciseOpen}
        onClose={() => setIsAddExerciseOpen(false)}
        onExerciseAdded={loadExercises}
      />
    </div>
  );
}
