"use client";

import { Plus, Trash2, Zap } from "lucide-react";
import type { Skill } from "@/types/resume";

interface Props {
  skills: Skill[];
  onAdd: (name?: string) => void;
  onUpdate: (id: string, field: keyof Skill, value: string) => void;
  onRemove: (id: string) => void;
}

const LEVELS = ["beginner", "intermediate", "advanced", "expert"] as const;

const LEVEL_COLORS: Record<Skill["level"], string> = {
  beginner: "bg-slate-500",
  intermediate: "bg-brand-500",
  advanced: "bg-accent-500",
  expert: "bg-green-500",
};

const LEVEL_WIDTHS: Record<Skill["level"], string> = {
  beginner: "w-1/4",
  intermediate: "w-2/4",
  advanced: "w-3/4",
  expert: "w-full",
};

const SUGGESTED_SKILLS = [
  "JavaScript", "TypeScript", "React", "Node.js", "Python", "SQL",
  "Git", "Docker", "AWS", "Figma", "Communication", "Leadership",
];

export function SkillsForm({ skills, onAdd, onUpdate, onRemove }: Props) {
  const addSuggested = (name: string) => {
    const alreadyAdded = skills.some((s) => s.name.toLowerCase() === name.toLowerCase());
    if (!alreadyAdded) {
      onAdd(name);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Skills</h2>
        <p className="text-slate-400 text-sm">Add your technical and soft skills</p>
      </div>

      {/* Suggestions */}
      <div>
        <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
          <Zap className="w-3 h-3" />
          Quick add popular skills
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_SKILLS.map((skill) => {
            const added = skills.some((s) => s.name.toLowerCase() === skill.toLowerCase());
            return (
              <button
                key={skill}
                onClick={() => !added && addSuggested(skill)}
                disabled={added}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  added
                    ? "bg-brand-500/20 border-brand-500/30 text-brand-400 cursor-default"
                    : "bg-slate-800 border-slate-700 text-slate-400 hover:border-brand-500/50 hover:text-brand-400"
                }`}
              >
                {added ? "✓ " : "+ "}
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      {skills.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-slate-700 rounded-2xl">
          <p className="text-slate-400 mb-4">No skills added yet</p>
          <button
            onClick={() => onAdd()}
            className="px-4 py-2 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium hover:bg-brand-500/20 transition-colors"
          >
            Add your first skill
          </button>
        </div>
      )}

      <div className="space-y-3">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/50 border border-slate-700"
          >
            <div className="flex-1">
              <input
                type="text"
                value={skill.name}
                onChange={(e) => onUpdate(skill.id, "name", e.target.value)}
                placeholder="e.g. React, Leadership, Python..."
                className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm"
              />
              {/* Skill bar */}
              <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${LEVEL_COLORS[skill.level]} ${LEVEL_WIDTHS[skill.level]}`}
                />
              </div>
            </div>

            <select
              value={skill.level}
              onChange={(e) => onUpdate(skill.id, "level", e.target.value)}
              className="bg-slate-700 border border-slate-600 text-white text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-brand-500 cursor-pointer"
            >
              {LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </option>
              ))}
            </select>

            <button
              onClick={() => onRemove(skill.id)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {skills.length > 0 && (
        <button
          onClick={() => onAdd()}
          className="w-full py-3 rounded-xl border-2 border-dashed border-slate-700 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Another Skill
        </button>
      )}
    </div>
  );
}
