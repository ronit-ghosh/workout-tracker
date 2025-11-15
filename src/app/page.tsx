"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Download,
  Dumbbell,
} from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { WorkoutForm } from "@/components/workout-form";
import { WorkoutList } from "@/components/workout-list";
import { AddExerciseModal } from "@/components/add-exercise-modal";
import { EditWorkoutModal } from "@/components/edit-workout-modal";
import { ExportModal } from "@/components/export-modal";
import { getStoredData, getDayWorkouts } from "@/lib/storage";
import { Exercise, WorkoutSet } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/date-picker";

export default function Home() {
  const [date, setDate] = useState<Date>(new Date());
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [workouts, setWorkouts] = useState<WorkoutSet[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAddExerciseOpen, setIsAddExerciseOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<WorkoutSet | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const loadData = () => {
    const data = getStoredData();
    setExercises(data.exercises);
    setWorkouts(getDayWorkouts(formatDateString(date)));
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    setWorkouts(getDayWorkouts(formatDateString(date)));
  }, [date]);

  const changeDate = (days: number) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + days);
    setDate(newDate);
  };

  const handleEditWorkout = (workout: WorkoutSet) => {
    setEditingWorkout(workout);
    setIsEditOpen(true);
  };

  function formatDate(date: Date | undefined) {
    if (!date) {
      return "";
    }

    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  const handleDateChange = (date: Date) => {
    setDate(date);
  };

  // Helper function to convert Date to YYYY-MM-DD format
  const formatDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-afacad">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="sm:text-3xl text-2xl font-bold">Workout Tracker</h1>
          <div className="flex gap-2">
            <Link href="/exercises" aria-label="View exercises">
              <Button variant="outline" size="icon">
                <Dumbbell size={24} />
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>

        {/* Date Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Button variant="outline" size="icon" onClick={() => changeDate(-1)}>
            <ChevronLeft size={24} />
          </Button>

          <div className="text-center">
            <h2 className="sm:text-2xl text-xl font-semibold">
              {formatDate(date)}
            </h2>

            <DatePicker date={date} onChange={handleDateChange} />
          </div>

          <Button variant="outline" size="icon" onClick={() => changeDate(1)}>
            <ChevronRight size={24} />
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="flex min-[425px]:h-auto h-30 gap-2 mb-8 max-[425px]:flex-col flex-row">
          <Button
            size="lg"
            onClick={() => setIsFormOpen(true)}
            className="flex-1"
          >
            <Plus size={20} />
            Add Workout
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={() => setIsAddExerciseOpen(true)}
            className="flex-1"
          >
            <Plus size={20} />
            Add Exercise
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsExportOpen(true)}
            aria-label="Export data"
            className="max-[425px]:w-full"
          >
            <Download size={20} />
          </Button>
        </div>

        {/* Workouts List */}
        <div className="border border-border rounded-lg p-6">
          <WorkoutList
            workouts={workouts}
            onWorkoutDeleted={loadData}
            onEditWorkout={handleEditWorkout}
          />
        </div>
      </div>

      {/* Modals */}
      <WorkoutForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        exercises={exercises}
        date={formatDateString(date)}
        onWorkoutAdded={loadData}
      />

      <AddExerciseModal
        isOpen={isAddExerciseOpen}
        onClose={() => setIsAddExerciseOpen(false)}
        onExerciseAdded={loadData}
      />

      <EditWorkoutModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        workout={editingWorkout}
        exercises={exercises}
        onWorkoutUpdated={loadData}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />
    </div>
  );
}
