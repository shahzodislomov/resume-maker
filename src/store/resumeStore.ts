"use client";

import { useState, useCallback, useEffect, useEffectEvent } from "react";
import type {
  ResumeData,
  WorkExperience,
  Education,
  Skill,
  Project,
  ResumeTemplate,
} from "@/types/resume";

const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
};

const RESUME_STORAGE_KEY = "cv-maker-resume";
const TEMPLATE_STORAGE_KEY = "cv-maker-template";

export function useResumeStore() {
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResumeData)
  const [template, setTemplate] = useState<ResumeTemplate>("modern");
  const [h, setH] = useState(false);
  const [ishydrated, setIsHydrated] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  useEffect(() => {
    const storedResume = window.localStorage.getItem(RESUME_STORAGE_KEY);
    const storedTemplate = window.localStorage.getItem(TEMPLATE_STORAGE_KEY)

    if (storedResume){
      setResumeData(JSON.parse(storedResume))
    }
    if (storedTemplate) {
      setTemplate(storedTemplate as ResumeTemplate)
    }
  }, []);
    useEffect(() => {
    window.localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    window.localStorage.setItem(TEMPLATE_STORAGE_KEY, template);
  }, [template]);

  useEffect(() => {
    if (!h){
      window.localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resumeData));
    }
  }, [resumeData,h]);

  useEffect(() => {
    if (!h){
      window.localStorage.setItem(TEMPLATE_STORAGE_KEY, template);
    }
  }, [template,h]);

  const handleBeforeUnload = useEffectEvent(() => {
    window.localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resumeData));
    window.localStorage.setItem(TEMPLATE_STORAGE_KEY, template);
  });

  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [handleBeforeUnload]);
  

  const addExperience = useCallback(() => {
    const newExp: WorkExperience = {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    setResumeData((prev) => ({ ...prev, experience: [...prev.experience, newExp] }));
  }, []);

  const updateExperience = useCallback(
    (id: string, field: keyof WorkExperience, value: string | boolean) => {
      setResumeData((prev) => ({
        ...prev,
        experience: prev.experience.map((exp) =>
          exp.id === id ? { ...exp, [field]: value } : exp
        ),
      }));
    },
    []
  );
  const updatePersonalInfo = useCallback(
    (field: keyof ResumeData["personalInfo"], value: string) => {
      setResumeData((prev) => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, [field]: value },
      }));
    },
    []
  );

  const removeExperience = useCallback((id: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  }, []);

  const addEducation = useCallback(() => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
      description: "",
    };
    setResumeData((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
  }, []);

  const updateEducation = useCallback(
    (id: string, field: keyof Education, value: string) => {
      setResumeData((prev) => ({
        ...prev,
        education: prev.education.map((edu) =>
          edu.id === id ? { ...edu, [field]: value } : edu
        ),
      }));
    },
    []
  );

  const removeEducation = useCallback((id: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  }, []);

  const addSkill = useCallback((name = "") => {
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      name,
      level: "intermediate",
    };
    setResumeData((prev) => ({ ...prev, skills: [...prev.skills, newSkill] }));
  }, []);

  const updateSkill = useCallback(
    (id: string, field: keyof Skill, value: string) => {
      setResumeData((prev) => ({
        ...prev,
        skills: prev.skills.map((skill) =>
          skill.id === id ? { ...skill, [field]: value } : skill
        ),
      }));
    },
    []
  );

  const removeSkill = useCallback((id: string) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }));
  }, []);

  const addProject = useCallback(() => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: "",
      description: "",
      technologies: "",
      link: "",
    };
    setResumeData((prev) => ({ ...prev, projects: [...prev.projects, newProject] }));
  }, []);

  const updateProject = useCallback(
    (id: string, field: keyof Project, value: string) => {
      setResumeData((prev) => ({
        ...prev,
        projects: prev.projects.map((proj) =>
          proj.id === id ? { ...proj, [field]: value } : proj
        ),
      }));
    },
    []
  );

  const removeProject = useCallback((id: string) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((proj) => proj.id !== id),
    }));
  }, []);

  const enhanceWithAI = useCallback(
    async (section: "summary" | "experience" | "all") => {
      setIsEnhancing(true);
      try {
        const response = await fetch("/api/enhance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section, resumeData }),
        });

        if (!response.ok) throw new Error("Enhancement failed");

        const data = await response.json();

        if (section === "summary" && data.summary) {
          setResumeData((prev) => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, summary: data.summary },
          }));
        } else if (section === "experience" && data.experience) {
          setResumeData((prev) => ({ ...prev, experience: data.experience }));
        } else if (section === "all") {
          if (data.summary) {
            setResumeData((prev) => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, summary: data.summary },
            }));
          }
          if (data.experience) {
            setResumeData((prev) => ({ ...prev, experience: data.experience }));
          }
        }
      } catch (error) {
        console.error("AI enhancement error:", error);
      } finally {
        setIsEnhancing(false);
      }
    },
    [resumeData]
  );

  return {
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
};
}
