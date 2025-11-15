"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { addExercise } from "@/lib/storage";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

interface AddExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExerciseAdded: () => void;
}

const EMOJI_OPTIONS = ["💪", "🦵", "⚡", "🔝", "🏋️", "🤸", "🧘", "🚴"];

export function AddExerciseModal({
  isOpen,
  onClose,
  onExerciseAdded,
}: AddExerciseModalProps) {
  const [name, setName] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState(EMOJI_OPTIONS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addExercise({
      id: Date.now().toString(),
      name: name.trim(),
      icon: selectedEmoji,
    });

    setName("");
    setSelectedEmoji(EMOJI_OPTIONS[0]);
    onExerciseAdded();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card border border-border rounded-lg p-6 max-w-sm w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Add Exercise</h2>
          <Button variant="outline" size="icon-sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label
              htmlFor="exercise-name"
              className="block text-sm font-medium mb-2"
            >
              Exercise Name
            </Label>
            <Input
              id="exercise-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Bench Press"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <Label
              htmlFor="exercise-icons"
              className="block text-sm font-medium mb-2"
            >
              Icon
            </Label>
            <div className="grid grid-cols-4 gap-2">
              {EMOJI_OPTIONS.map((emoji) => (
                <Button
                  variant="secondary"
                  size="lg"
                  id="exercise-icons"
                  key={emoji}
                  type="button"
                  onClick={() => setSelectedEmoji(emoji)}
                  className={`p-3 rounded-lg border-2 text-xl transition-all ${
                    selectedEmoji === emoji
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-border/50"
                  }`}
                >
                  {emoji}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              variant="secondary"
              size="lg"
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
            >
              Cancel
            </Button>
            <Button
              size="lg"
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
            >
              Add Exercise
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
