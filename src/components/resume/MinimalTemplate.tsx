import type { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export function MinimalTemplate({ data }: Props) {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div
      className="bg-white text-[#0f172a] w-[794px] min-h-[1123px] shrink-0 font-sans text-sm"
      id="resume-output"
    >
      <div className="px-10 py-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-light tracking-tight text-[#0f172a] mb-2">
            {personalInfo.fullName || "Your Name"}
          </h1>
          <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-[#94a3b8]">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          </div>
        </div>

        {/* Thin divider */}
        <div className="h-px bg-[#e2e8f0]" />

        {/* Summary */}
        {personalInfo.summary && (
          <p className="text-[#64748b] leading-relaxed text-xs max-w-2xl">{personalInfo.summary}</p>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <MinimalSectionHeader title="Experience" />
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-4 gap-4">
                  <div className="text-xs text-[#94a3b8] pt-0.5 leading-relaxed">
                    <p>{exp.startDate}</p>
                    <p>— {exp.current ? "Present" : exp.endDate}</p>
                  </div>
                  <div className="col-span-3">
                    <h3 className="font-medium text-[#0f172a]">{exp.position}</h3>
                    <p className="text-xs text-[#94a3b8] mb-1.5">{exp.company}</p>
                    {exp.description && (
                      <div className="text-xs text-[#475569] leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <MinimalSectionHeader title="Education" />
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="grid grid-cols-4 gap-4">
                  <div className="text-xs text-[#94a3b8] pt-0.5">
                    <p>{edu.startDate}</p>
                    <p>— {edu.endDate}</p>
                  </div>
                  <div className="col-span-3">
                    <h3 className="font-medium text-[#0f172a] text-xs">
                      {edu.degree}{edu.field ? `, ${edu.field}` : ""}
                    </h3>
                    <p className="text-xs text-[#94a3b8]">{edu.institution}</p>
                    {edu.gpa && <p className="text-xs text-[#94a3b8]">GPA: {edu.gpa}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <MinimalSectionHeader title="Skills" />
            <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-3 py-1 rounded-full border border-[#e2e8f0] text-xs text-[#475569]"
                    >
                      {skill.name}
                    </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <MinimalSectionHeader title="Projects" />
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="grid grid-cols-4 gap-4">
                  <div className="text-xs text-[#94a3b8] pt-0.5">
                    {proj.technologies && (
                      <p className="leading-relaxed">{proj.technologies}</p>
                    )}
                  </div>
                  <div className="col-span-3">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-[#0f172a] text-xs">{proj.name}</h3>
                      {proj.link && (
                        <span className="text-xs text-[#94a3b8]">↗ {proj.link}</span>
                      )}
                    </div>
                    {proj.description && (
                      <p className="text-xs text-[#475569] mt-1 leading-relaxed">{proj.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function MinimalSectionHeader({ title }: { title: string }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#94a3b8] mb-3">
      {title}
    </h2>
  );
}
