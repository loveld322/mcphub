"use client";

import { cn } from "@/lib/utils";
import { categories } from "@/lib/data";
import {
  Layers,
  Globe,
  Database,
  Palette,
  Cloud,
  Bot,
  Shield,
  MessageSquare,
  Folder,
  Code,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Globe,
  Database,
  Palette,
  Cloud,
  Bot,
  Shield,
  MessageSquare,
  Folder,
  Code,
};

interface CategoryFilterProps {
  active: string;
  onSelect: (id: string) => void;
}

export function CategoryFilter({ active, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {categories.map((cat) => {
        const Icon = iconMap[cat.icon] || Layers;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              active === cat.id
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
            )}
          >
            <Icon className="h-3 w-3" />
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
