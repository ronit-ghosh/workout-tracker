"use client";

import * as React from "react";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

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

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

function parseDateString(input: string): Date | null {
  if (!input || input.trim() === "") {
    return null;
  }

  // Try parsing the formatted date string "Month DD, YYYY" (e.g., "June 01, 2025")
  const formattedMatch = input.match(/^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/);
  if (formattedMatch) {
    const [, monthStr, day, year] = formattedMatch;
    const date = new Date(`${monthStr} ${day}, ${year}`);
    if (isValidDate(date)) {
      return date;
    }
  }

  // Try parsing various date formats
  const date = new Date(input);
  if (isValidDate(date)) {
    return date;
  }

  return null;
}

export function DatePicker({
  date: externalDate,
  onChange,
}: {
  date?: Date;
  onChange: (date: Date) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date>(externalDate || new Date());
  const [month, setMonth] = React.useState<Date>(date);
  const [value, setValue] = React.useState(formatDate(date));
  const lastExternalDateRef = React.useRef<string | undefined>(undefined);

  // Sync with external date prop
  React.useEffect(() => {
    if (externalDate) {
      const externalDateStr = externalDate.toDateString();
      // Only update if the external date actually changed
      if (lastExternalDateRef.current !== externalDateStr) {
        lastExternalDateRef.current = externalDateStr;
        setDate(externalDate);
        setMonth(externalDate);
        setValue(formatDate(externalDate));
      }
    }
  }, [externalDate]);

  return (
    <div className="flex flex-col gap-3 mt-3 sm:mx-0 mx-2">
      <div className="relative flex gap-2">
        <Input
          id="date"
          value={value}
          placeholder="June 01, 2025"
          className="bg-background"
          onChange={(e) => {
            const inputValue = e.target.value;
            setValue(inputValue);
            const parsedDate = parseDateString(inputValue);
            if (parsedDate) {
              setDate(parsedDate);
              setMonth(parsedDate);
              onChange(parsedDate);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id="date-picker"
              variant="ghost"
              className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
            >
              <CalendarIcon className="size-3.5" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto overflow-hidden p-0"
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(selectedDate) => {
                if (selectedDate) {
                  setDate(selectedDate);
                  setValue(formatDate(selectedDate));
                  setOpen(false);
                  onChange(selectedDate);
                }
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
