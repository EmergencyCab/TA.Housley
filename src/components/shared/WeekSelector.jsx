import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "lucide-react";

export default function WeekSelector({ value, onChange, totalWeeks = 15 }) {
  return (
    <div className="flex items-center gap-2">
      <Calendar className="w-4 h-4 text-muted-foreground" />
      <Select value={String(value)} onValueChange={(v) => onChange(Number(v))}>
        <SelectTrigger className="w-40 glass-card border-0">
          <SelectValue placeholder="Select week" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0">All Weeks</SelectItem>
          {Array.from({ length: totalWeeks }, (_, i) => (
            <SelectItem key={i + 1} value={String(i + 1)}>
              Week {i + 1}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
