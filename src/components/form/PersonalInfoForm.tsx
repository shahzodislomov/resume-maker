"use client";

import { Sparkles, Loader2 } from "lucide-react";
import type { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData["personalInfo"];
  onChange: (field: keyof ResumeData["personalInfo"], value: string) => void;
  onEnhance: () => void;
  isEnhancing: boolean;
}

export function PersonalInfoForm({ data, onChange, onEnhance, isEnhancing }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Personal Information</h2>
        <p className="text-slate-400 text-sm">Your basic contact details and professional summary</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Full Name"
          value={data.fullName}
          onChange={(v) => onChange("fullName", v)}
          placeholder="Jane Smith"
          required
        />
        <InputField
          label="Email"
          value={data.email}
          onChange={(v) => onChange("email", v)}
          placeholder="jane@example.com"
          type="email"
          required
        />
        <InputField
          label="Phone"
          value={data.phone}
          onChange={(v) => onChange("phone", v)}
          placeholder="+1 (555) 000-0000"
          type="tel"
        />
        <InputField
          label="Location"
          value={data.location}
          onChange={(v) => onChange("location", v)}
          placeholder="San Francisco, CA"
        />
        <InputField
          label="LinkedIn"
          value={data.linkedin}
          onChange={(v) => onChange("linkedin", v)}
          placeholder="linkedin.com/in/janesmith"
        />
        <InputField
          label="Website / Portfolio"
          value={data.website}
          onChange={(v) => onChange("website", v)}
          placeholder="janesmith.dev"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-300">
            Professional Summary
          </label>
          <button
            onClick={onEnhance}
            disabled={isEnhancing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-400 text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEnhancing ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
            {isEnhancing ? "Enhancing..." : "AI Enhance"}
          </button>
        </div>
        <textarea
          value={data.summary}
          onChange={(e) => onChange("summary", e.target.value)}
          placeholder="Experienced software engineer with 5+ years building scalable web applications..."
          rows={5}
          className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors resize-none text-sm"
        />
        <p className="text-xs text-slate-500 mt-1">
          Tip: Click &quot;AI Enhance&quot; to have AI craft a compelling summary based on your experience.
        </p>
      </div>
    </div>
  );
}

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

function InputField({ label, value, onChange, placeholder, type = "text", required }: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">
        {label}
        {required && <span className="text-brand-400 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors text-sm"
      />
    </div>
  );
}
