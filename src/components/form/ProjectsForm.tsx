"use client";

import { Plus, Trash2, FolderGit2 } from "lucide-react";
import type { Project } from "@/types/resume";

interface Props {
  projects: Project[];
  onAdd: () => void;
  onUpdate: (id: string, field: keyof Project, value: string) => void;
  onRemove: (id: string) => void;
}

export function ProjectsForm({ projects, onAdd, onUpdate, onRemove }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Projects</h2>
        <p className="text-slate-400 text-sm">Showcase your notable personal or professional projects</p>
      </div>

      {projects.length === 0 && (
        <div className="text-center py-12 border-2 border-dashed border-slate-700 rounded-2xl">
          <FolderGit2 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 mb-4">No projects added yet</p>
          <button
            onClick={onAdd}
            className="px-4 py-2 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium hover:bg-brand-500/20 transition-colors"
          >
            Add your first project
          </button>
        </div>
      )}

      <div className="space-y-4">
        {projects.map((proj, index) => (
          <div
            key={proj.id}
            className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-400">
                Project {index + 1}
              </span>
              <button
                onClick={() => onRemove(proj.id)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Project Name"
                value={proj.name}
                onChange={(v) => onUpdate(proj.id, "name", v)}
                placeholder="E-commerce Platform"
              />
              <InputField
                label="Live Link (optional)"
                value={proj.link}
                onChange={(v) => onUpdate(proj.id, "link", v)}
                placeholder="https://github.com/you/project"
              />
              <div className="sm:col-span-2">
                <InputField
                  label="Technologies Used"
                  value={proj.technologies}
                  onChange={(v) => onUpdate(proj.id, "technologies", v)}
                  placeholder="React, Node.js, PostgreSQL, AWS"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Description
              </label>
              <textarea
                value={proj.description}
                onChange={(e) => onUpdate(proj.id, "description", e.target.value)}
                placeholder="Built a full-stack e-commerce app with real-time inventory, payment processing, and admin dashboard. Serves 5,000+ monthly active users."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors resize-none text-sm"
              />
            </div>
          </div>
        ))}
      </div>

      {projects.length > 0 && (
        <button
          onClick={onAdd}
          className="w-full py-3 rounded-xl border-2 border-dashed border-slate-700 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Another Project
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
