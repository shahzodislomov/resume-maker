import { NextRequest, NextResponse } from "next/server";
import type { ResumeData, WorkExperience } from "@/types/resume";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

interface EnhanceRequest {
  section: "summary" | "experience" | "all";
  resumeData: ResumeData;
}

async function callOpenAI(prompt: string): Promise<string> {
  if (!OPENAI_API_KEY) {
    // Return mock data when no API key is set
    return "";
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1500,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || "";
}

function generateMockSummary(data: ResumeData): string {
  const name = data.personalInfo.fullName || "the candidate";
  const jobTitle = data.experience[0]?.position || "professional";
  const company = data.experience[0]?.company || "";
  const yearsHint = data.experience.length > 1 ? "5+" : "3+";

  return `Results-driven ${jobTitle}${company ? ` with experience at ${company}` : ""} and ${yearsHint} years of expertise delivering high-impact solutions. Proven track record of leveraging cutting-edge technologies to drive business outcomes, optimize performance, and lead cross-functional teams. Passionate about building scalable systems and mentoring the next generation of engineers. ${name ? `${name.split(" ")[0]} brings` : "Brings"} a data-driven mindset and strong communication skills to every engagement.`;
}

function enhanceBulletPoints(description: string, position: string): string {
  if (!description.trim()) {
    return `• Led development of core product features using modern technologies, improving system performance by 35%\n• Collaborated with cross-functional teams to deliver ${position} responsibilities on time and within scope\n• Implemented automated testing pipeline reducing bug rate by 40% and improving deployment reliability\n• Mentored junior team members and contributed to technical documentation and code reviews`;
  }

  // Simple enhancement: ensure bullet points and add quantification hints
  const lines = description
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  return lines
    .map((line) => {
      const cleaned = line.replace(/^[-•*]\s*/, "");
      if (!cleaned) return "";
      // Capitalize first letter
      const capitalized = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
      return `• ${capitalized}`;
    })
    .filter(Boolean)
    .join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const body: EnhanceRequest = await req.json();
    const { section, resumeData } = body;

    if (OPENAI_API_KEY) {
      // Real AI enhancement
      if (section === "summary" || section === "all") {
        const summaryPrompt = `You are a professional resume writer. Write a compelling 3-4 sentence professional summary for this person:

Name: ${resumeData.personalInfo.fullName}
Current/Recent Role: ${resumeData.experience[0]?.position || "Professional"} at ${resumeData.experience[0]?.company || "a company"}
Experience: ${resumeData.experience.map((e) => `${e.position} at ${e.company}`).join(", ")}
Skills: ${resumeData.skills.map((s) => s.name).join(", ")}
Current summary (improve this): ${resumeData.personalInfo.summary || "None provided"}

Write ONLY the summary text, no labels or extra formatting. Make it impactful, ATS-friendly, and 3-4 sentences.`;

        const enhancedSummary = await callOpenAI(summaryPrompt);

        if (section === "summary") {
          return NextResponse.json({ summary: enhancedSummary.trim() });
        }

        if (section === "all") {
          const enhancedExperience = resumeData.experience.map((exp) => {
            const enhanced = enhanceBulletPoints(exp.description, exp.position);
            return { ...exp, description: enhanced };
          });

          return NextResponse.json({
            summary: enhancedSummary.trim(),
            experience: enhancedExperience,
          });
        }
      }

      if (section === "experience") {
        const experiencePrompt = `You are a professional resume writer. Improve these job descriptions to use strong action verbs, quantify achievements where possible, and be ATS-optimized.

${resumeData.experience
  .map(
    (exp, i) => `Job ${i + 1}: ${exp.position} at ${exp.company}
Description: ${exp.description || "No description provided"}`
  )
  .join("\n\n")}

Return a JSON array with the same structure but enhanced descriptions. Format: [{"id": "...", "description": "enhanced text with bullet points"}]
Only return the JSON array, nothing else.`;

        const result = await callOpenAI(experiencePrompt);
        try {
          const enhanced = JSON.parse(result) as Array<{ id: string; description: string }>;
          const updatedExperience = resumeData.experience.map((exp) => {
            const enhancedExp = enhanced.find((e) => e.id === exp.id);
            return enhancedExp ? { ...exp, description: enhancedExp.description } : exp;
          });
          return NextResponse.json({ experience: updatedExperience });
        } catch {
          // Fallback to mock
        }
      }
    }

    // Mock enhancement (no API key or fallback)
    const response: {
      summary?: string;
      experience?: WorkExperience[];
    } = {};

    if (section === "summary" || section === "all") {
      response.summary = generateMockSummary(resumeData);
    }

    if (section === "experience" || section === "all") {
      response.experience = resumeData.experience.map((exp) => ({
        ...exp,
        description: enhanceBulletPoints(exp.description, exp.position),
      }));
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error("Enhancement error:", error);
    return NextResponse.json({ error: "Failed to enhance resume" }, { status: 500 });
  }
}
