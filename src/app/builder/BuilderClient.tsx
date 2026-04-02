"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import { FORM_STEPS, type FormStep } from "@/types/resume";
import { PersonalInfoForm } from "@/components/form/PersonalInfoForm";
import { ExperienceForm } from "@/components/form/ExperienceForm";
import { EducationForm } from "@/components/form/EducationForm";
import { SkillsForm } from "@/components/form/SkillsForm";
import { ProjectsForm } from "@/components/form/ProjectsForm";
import { ResumePreview } from "@/components/resume/ResumePreview";

export function BuilderClient() {
  const [currentStep, setCurrentStep] = useState<FormStep>("personal");
  const [showPreview, setShowPreview] = useState(false);

  const store = useResumeStore();
  const {
    resumeData,
    template,
    setTemplate,
    isEnhancing,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    enhanceWithAI,
  } = store;

  const currentStepIndex = FORM_STEPS.findIndex((s) => s.id === currentStep);

  const goNext = () => {
    const next = FORM_STEPS[currentStepIndex + 1];
    if (next) setCurrentStep(next.id);
  };

  const goPrev = () => {
    const prev = FORM_STEPS[currentStepIndex - 1];
    if (prev) setCurrentStep(prev.id);
  };

  const isLastStep = currentStepIndex === FORM_STEPS.length - 1;
  const isFirstStep = currentStepIndex === 0;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 no-print">
        <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>

          <div className="w-px h-5 bg-slate-700" />

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-white text-sm hidden sm:inline">ResumeAI Builder</span>
          </div>

          <div className="flex-1" />

          {/* Step pills */}
          <div className="hidden md:flex items-center gap-1">
            {FORM_STEPS.map((step, i) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  step.id === currentStep
                    ? "bg-brand-500/20 text-brand-300 border border-brand-500/40"
                    : i < currentStepIndex
                    ? "text-green-400 hover:text-green-300"
                    : "text-slate-500 hover:text-slate-400"
                }`}
              >
                {i < currentStepIndex && <span className="mr-1">✓</span>}
                {step.label}
              </button>
            ))}
          </div>

          <div className="flex-1 hidden md:block" />

          <button
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-sm hover:border-slate-600 transition-colors md:hidden"
          >
            {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showPreview ? "Form" : "Preview"}
          </button>
        </div>

        {/* Mobile step progress */}
        <div className="md:hidden px-4 pb-2 flex items-center gap-2">
          {FORM_STEPS.map((step, i) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(step.id)}
              className={`h-1 rounded-full flex-1 transition-all ${
                step.id === currentStep
                  ? "bg-brand-500"
                  : i < currentStepIndex
                  ? "bg-green-500/60"
                  : "bg-slate-700"
              }`}
            />
          ))}
        </div>
      </header>

      <div className="flex-1 flex max-w-[1600px] mx-auto w-full">
        {/* Form panel */}
        <div
          className={`flex flex-col w-full md:w-[480px] lg:w-[520px] xl:w-[560px] shrink-0 border-r border-slate-800 ${
            showPreview ? "hidden md:flex" : "flex"
          } no-print`}
        >
          <div className="flex-1 overflow-y-auto p-6">
            {currentStep === "personal" && (
              <PersonalInfoForm
                data={resumeData.personalInfo}
                onChange={updatePersonalInfo}
                onEnhance={() => enhanceWithAI("summary")}
                isEnhancing={isEnhancing}
              />
            )}
            {currentStep === "experience" && (
              <ExperienceForm
                experience={resumeData.experience}
                onAdd={addExperience}
                onUpdate={updateExperience}
                onRemove={removeExperience}
                onEnhance={() => enhanceWithAI("experience")}
                isEnhancing={isEnhancing}
              />
            )}
            {currentStep === "education" && (
              <EducationForm
                education={resumeData.education}
                onAdd={addEducation}
                onUpdate={updateEducation}
                onRemove={removeEducation}
              />
            )}
            {currentStep === "skills" && (
              <SkillsForm
                skills={resumeData.skills}
                onAdd={addSkill}
                onUpdate={updateSkill}
                onRemove={removeSkill}
              />
            )}
            {currentStep === "projects" && (
              <ProjectsForm
                projects={resumeData.projects}
                onAdd={addProject}
                onUpdate={updateProject}
                onRemove={removeProject}
              />
            )}
            {currentStep === "preview" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Preview & Export</h2>
                  <p className="text-slate-400 text-sm">
                    Your resume is ready! Choose a template and download your PDF.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                  <p className="text-green-400 text-sm font-medium">
                    Your resume is complete. Use the panel on the right to select a template and export.
                  </p>
                </div>
                <button
                  onClick={() => enhanceWithAI("all")}
                  disabled={isEnhancing}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-brand-500/20 to-accent-500/20 border border-brand-500/30 text-brand-300 font-medium text-sm hover:from-brand-500/30 hover:to-accent-500/30 transition-colors disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  {isEnhancing ? "Enhancing with AI..." : "AI Enhance Everything"}
                </button>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="border-t border-slate-800 p-4 flex items-center justify-between">
            <button
              onClick={goPrev}
              disabled={isFirstStep}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-sm font-medium hover:border-slate-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>

            <span className="text-xs text-slate-500">
              {currentStepIndex + 1} / {FORM_STEPS.length}
            </span>

            {!isLastStep ? (
              <button
                onClick={goNext}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setShowPreview(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white text-sm font-medium hover:opacity-90 transition-opacity md:hidden"
              >
                <Eye className="w-4 h-4" />
                View Resume
              </button>
            )}
          </div>
        </div>

        {/* Preview panel */}
        <div
          className={`flex-1 p-4 lg:p-6 overflow-hidden ${
            showPreview || currentStep === "preview" ? "flex flex-col" : "hidden md:flex md:flex-col"
          }`}
        >
          <ResumePreview
            data={resumeData}
            template={template}
            onTemplateChange={setTemplate}
          />
        </div>
      </div>
    </div>
  );
}
