"use client";

import { Plus, Trash2, GraduationCap } from "lucide-react";
import type { Education } from "@/types/resume";

interface Props {
  education: Education[];
  onAdd: () => void;
  onUpdate: (id: string, field: keyof Education, value: string) => void;
  onRemove: (id: string) => void;
}

export function EducationForm({ education, onAdd, onUpdate, onRemove }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Education</h2>
        <p className="text-slate-400 text-sm">Add your academic background</p>
      </div>

      {education.length === 0 && (
        <div className="text-center py-12 border-2 border-dashed border-slate-700 rounded-2xl">
          <GraduationCap className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 mb-4">No education added yet</p>
          <button
            onClick={onAdd}
            className="px-4 py-2 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium hover:bg-brand-500/20 transition-colors"
          >
            Add your education
          </button>
        </div>
      )}

      <div className="space-y-4">
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-400">
                Education {index + 1}
              </span>
              <button
                onClick={() => onRemove(edu.id)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <InputField
                  label="Institution"
                  value={edu.institution}
                  onChange={(v) => onUpdate(edu.id, "institution", v)}
                  placeholder="Massachusetts Institute of Technology"
                />
              </div>
              <InputField
                label="Degree"
                value={edu.degree}
                onChange={(v) => onUpdate(edu.id, "degree", v)}
                placeholder="Bachelor of Science"
              />
              <InputField
                label="Field of Study"
                value={edu.field}
                onChange={(v) => onUpdate(edu.id, "field", v)}
                placeholder="Computer Science"
              />
              <InputField
                label="Start Date"
                value={edu.startDate}
                onChange={(v) => onUpdate(edu.id, "startDate", v)}
                placeholder="Sep 2018"
              />
              <InputField
                label="End Date"
                value={edu.endDate}
                onChange={(v) => onUpdate(edu.id, "endDate", v)}
                placeholder="May 2022"
              />
              <InputField
                label="GPA (optional)"
                value={edu.gpa}
                onChange={(v) => onUpdate(edu.id, "gpa", v)}
                placeholder="3.8/4.0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Additional Details (optional)
              </label>
              <textarea
                value={edu.description}
                onChange={(e) => onUpdate(edu.id, "description", e.target.value)}
                placeholder="Relevant coursework, honors, activities..."
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors resize-none text-sm"
              />
            </div>
          </div>
        ))}
      </div>

      {education.length > 0 && (
        <button
          onClick={onAdd}
          className="w-full py-3 rounded-xl border-2 border-dashed border-slate-700 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Another Degree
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
}

function InputField({ label, value, onChange, placeholder }: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors text-sm"
      />
    </div>
  );
}
