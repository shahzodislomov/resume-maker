import type { ResumeData } from "@/types/resume";
import { Mail, Phone, MapPin, Globe, Link2 } from "lucide-react";

interface Props {
  data: ResumeData;
}

export function ModernTemplate({ data }: Props) {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div
      className="bg-white text-[#0f172a] w-[794px] min-h-[1123px] shrink-0 font-sans text-sm"
      id="resume-output"
    >
      {/* Header */}
      <div
        className="text-white px-8 py-8"
        style={{ background: "linear-gradient(to right, #1e293b, #334155)" }}
      >
        <h1 className="text-3xl font-bold mb-1">{personalInfo.fullName || "Your Name"}</h1>
        {experience[0]?.position && (
          <p className="text-[#cbd5e1] text-base mb-4">{experience[0].position}</p>
        )}
        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#cbd5e1]">
          {personalInfo.email && (
            <span className="flex items-center gap-1.5 leading-none">
              <Mail className="w-3 h-3 shrink-0" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1.5 leading-none">
              <Phone className="w-3 h-3 shrink-0" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1.5 leading-none">
              <MapPin className="w-3 h-3 shrink-0" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1.5 leading-none">
              <Globe className="w-3 h-3 shrink-0" />
              {personalInfo.website}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1.5 leading-none">
              <Link2 className="w-3 h-3 shrink-0" />
              {personalInfo.linkedin}
            </span>
          )}
        </div>
      </div>

      <div className="p-8 space-y-6">
        {/* Summary */}
        {personalInfo.summary && (
          <section>
            <SectionHeader title="Profile" accent />
            <p className="text-[#475569] leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <SectionHeader title="Experience" accent />
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between mb-0.5">
                    <div>
                      <h3 className="font-semibold text-[#0f172a]">{exp.position}</h3>
                      <p className="text-[#64748b] text-xs">{exp.company}</p>
                    </div>
                    <span className="text-xs text-[#94a3b8] shrink-0 ml-4">
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  {exp.description && (
                    <div className="mt-1.5 text-[#475569] text-xs leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            {/* Education */}
            {education.length > 0 && (
              <section>
                <SectionHeader title="Education" accent />
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-[#0f172a] text-xs">
                            {edu.degree}{edu.field ? `, ${edu.field}` : ""}
                          </h3>
                          <p className="text-[#64748b] text-xs">{edu.institution}</p>
                        </div>
                        <span className="text-xs text-[#94a3b8] shrink-0 ml-4">
                          {edu.startDate} — {edu.endDate}
                        </span>
                      </div>
                      {edu.gpa && (
                        <p className="text-xs text-[#94a3b8] mt-0.5">GPA: {edu.gpa}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section>
                <SectionHeader title="Projects" accent />
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-[#0f172a] text-xs">{proj.name}</h3>
                        {proj.link && (
                          <span className="text-xs text-[#94a3b8] ml-4">{proj.link}</span>
                        )}
                      </div>
                      {proj.technologies && (
                        <p className="text-xs text-[#94a3b8] mt-0.5 italic">{proj.technologies}</p>
                      )}
                      {proj.description && (
                        <p className="text-xs text-[#475569] mt-1 leading-relaxed">{proj.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Skills sidebar */}
          {skills.length > 0 && (
            <div>
              <SectionHeader title="Skills" accent />
              <div className="space-y-2">
                {skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs text-[#334155]">{skill.name}</span>
                      <span className="text-xs text-[#94a3b8] capitalize">{skill.level}</span>
                    </div>
                    <div
                      style={{
                        display: "block",
                        position: "relative",
                        height: "4px",
                        lineHeight: "0",
                        fontSize: "0",
                        backgroundColor: "#e2e8f0",
                        borderRadius: "9999px",
                        overflow: "hidden",
                        marginTop: "10px",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          left: "0",
                          height: "4px",
                          backgroundColor: "#334155",
                          borderRadius: "9999px",
                          width:
                            skill.level === "beginner" ? "25%" :
                              skill.level === "intermediate" ? "50%" :
                                skill.level === "advanced" ? "75%" : "100%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, accent }: { title: string; accent?: boolean }) {
  return (
    <div
      className="flex items-center gap-3 mb-3 pb-1 border-b"
      style={{ borderColor: accent ? "#1e293b" : "#cbd5e1" }}
    >
      <h2 className="text-xs font-bold uppercase tracking-widest text-[#1e293b]">{title}</h2>
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        display: "inline-block",
        verticalAlign: "middle",
        flexShrink: 0,
        position: "relative",
        top: "1px", 
      }}
    >
      <path d={path} />
    </svg>
  );
}
