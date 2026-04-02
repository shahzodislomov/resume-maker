"use client";

import { Plus, Trash2, Sparkles, Loader2, Briefcase } from "lucide-react";
import type { WorkExperience } from "@/types/resume";

interface Props {
  experience: WorkExperience[];
  onAdd: () => void;
  onUpdate: (id: string, field: keyof WorkExperience, value: string | boolean) => void;
  onRemove: (id: string) => void;
  onEnhance: () => void;
  isEnhancing: boolean;
}

export function ExperienceForm({
  experience,
  onAdd,
  onUpdate,
  onRemove,
  onEnhance,
  isEnhancing,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Work Experience</h2>
          <p className="text-slate-400 text-sm">Add your relevant work history</p>
        </div>
        {experience.length > 0 && (
          <button
            onClick={onEnhance}
            disabled={isEnhancing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-400 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            {isEnhancing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {isEnhancing ? "Enhancing..." : "AI Enhance All"}
          </button>
        )}
      </div>

      {experience.length === 0 && (
        <div className="text-center py-12 border-2 border-dashed border-slate-700 rounded-2xl">
          <Briefcase className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 mb-4">No experience added yet</p>
          <button
            onClick={onAdd}
            className="px-4 py-2 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium hover:bg-brand-500/20 transition-colors"
          >
            Add your first job
          </button>
        </div>
      )}

      <div className="space-y-4">
        {experience.map((exp, index) => (
          <div
            key={exp.id}
            className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-400">
                Position {index + 1}
              </span>
              <button
                onClick={() => onRemove(exp.id)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Company"
                value={exp.company}
                onChange={(v) => onUpdate(exp.id, "company", v)}
                placeholder="Google"
              />
              <InputField
                label="Job Title"
                value={exp.position}
                onChange={(v) => onUpdate(exp.id, "position", v)}
                placeholder="Senior Software Engineer"
              />
              <InputField
                label="Start Date"
                value={exp.startDate}
                onChange={(v) => onUpdate(exp.id, "startDate", v)}
                placeholder="Jan 2022"
              />
              <div>
                <InputField
                  label="End Date"
                  value={exp.endDate}
                  onChange={(v) => onUpdate(exp.id, "endDate", v)}
                  placeholder="Present"
                  disabled={exp.current}
                />
                <label className="flex items-center gap-2 mt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => onUpdate(exp.id, "current", e.target.checked)}
                    className="rounded border-slate-600 bg-slate-700 text-brand-500 focus:ring-brand-500"
                  />
                  <span className="text-xs text-slate-400">Currently working here</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Description
              </label>
              <textarea
                value={exp.description}
                onChange={(e) => onUpdate(exp.id, "description", e.target.value)}
                placeholder="• Led development of microservices architecture reducing latency by 40%&#10;• Mentored 3 junior engineers&#10;• Shipped 15+ features to 1M+ users"
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors resize-none text-sm"
              />
              <p className="text-xs text-slate-500 mt-1">
                Use bullet points starting with action verbs. AI Enhance will improve these automatically.
              </p>
            </div>
          </div>
        ))}
      </div>

      {experience.length > 0 && (
        <button
          onClick={onAdd}
          className="w-full py-3 rounded-xl border-2 border-dashed border-slate-700 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Another Position
        </button>
      )}
    </div>
  );
}

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

function InputField({ label, value, onChange, placeholder, disabled }: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors text-sm disabled:opacity-40 disabled:cursor-not-allowed"
      />
    </div>
  );
}
