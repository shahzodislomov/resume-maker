import type { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export function ClassicTemplate({ data }: Props) {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div
      className="bg-white text-[#0f172a] w-[794px] min-h-[1123px] shrink-0 font-serif text-sm"
      id="resume-output"
    >
      {/* Header */}
      <div className="text-center border-b-2 border-[#0f172a] px-8 py-6">
        <h1 className="text-3xl font-bold tracking-wide mb-2">{personalInfo.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-[#475569]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
        </div>
      </div>

      <div className="px-8 py-6 space-y-5">
        {/* Summary */}
        {personalInfo.summary && (
          <section>
            <ClassicSectionHeader title="Professional Summary" />
            <p className="text-[#334155] leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <ClassicSectionHeader title="Work Experience" />
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-[#0f172a]">{exp.position}</h3>
                      <p className="text-[#475569] italic text-xs">{exp.company}</p>
                    </div>
                    <span className="text-xs text-[#64748b] shrink-0 ml-4">
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  {exp.description && (
                    <div className="mt-1.5 text-[#334155] text-xs leading-relaxed whitespace-pre-line ml-3">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <ClassicSectionHeader title="Education" />
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex items-start justify-between">
                  <div>
                      <h3 className="font-bold text-[#0f172a] text-xs">
                      {edu.degree}{edu.field ? `, ${edu.field}` : ""}
                    </h3>
                    <p className="text-[#475569] text-xs italic">{edu.institution}</p>
                    {edu.gpa && (
                      <p className="text-xs text-[#64748b]">GPA: {edu.gpa}</p>
                    )}
                  </div>
                  <span className="text-xs text-[#64748b] shrink-0 ml-4">
                    {edu.startDate} – {edu.endDate}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <ClassicSectionHeader title="Skills" />
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              {skills.map((skill, i) => (
                <span key={skill.id} className="text-xs text-[#334155]">
                  {skill.name}{i < skills.length - 1 ? " •" : ""}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <ClassicSectionHeader title="Projects" />
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-[#0f172a] text-xs">{proj.name}</h3>
                    {proj.link && (
                      <span className="text-xs text-[#94a3b8] ml-4">{proj.link}</span>
                    )}
                  </div>
                  {proj.technologies && (
                    <p className="text-xs text-[#64748b] italic mt-0.5">{proj.technologies}</p>
                  )}
                  {proj.description && (
                    <p className="text-xs text-[#334155] mt-1 leading-relaxed">{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function ClassicSectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-2">
      <h2 className="text-sm font-bold uppercase tracking-widest text-[#0f172a] border-b border-[#94a3b8] pb-1">
        {title}
      </h2>
    </div>
  );
}
