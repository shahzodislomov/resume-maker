import Link from "next/link";
import {
  Sparkles,
  FileText,
  Download,
  Zap,
  Shield,
  Eye,
  ChevronRight,
  Star,
  CheckCircle,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-white">ResumeAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/builder"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 text-white font-medium text-sm hover:opacity-90 transition-opacity"
            >
              Build My Resume
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-500/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-accent-500/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-brand-400/8 rounded-full blur-[80px]" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-8 animate-fade-in-up">
            <Sparkles className="w-4 h-4" />
            AI-Powered Resume Builder
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
            Build a resume that
            <span className="block bg-gradient-to-r from-brand-400 via-accent-400 to-brand-300 bg-clip-text text-transparent animate-gradient">
              lands interviews
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200">
            Let AI supercharge your resume. Fill in your details, get AI-enhanced bullet points,
            choose from professional templates, and export a polished PDF — in under 10 minutes.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <Link
              href="/builder"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-brand-500/25"
            >
              Start Building Free
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <div className="flex items-center gap-1 text-slate-400 text-sm">
              <CheckCircle className="w-4 h-4 text-green-400" />
              No sign-up required
            </div>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 mt-12 animate-fade-in-up delay-400">
            <div className="flex -space-x-2">
              {["bg-brand-400", "bg-accent-400", "bg-green-400", "bg-yellow-400", "bg-pink-400"].map(
                (color, i) => (
                  <div
                    key={i}
                    className={`w-9 h-9 rounded-full ${color} border-2 border-slate-950 flex items-center justify-center text-xs font-bold text-slate-900`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                )
              )}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
              </div>
              <p className="text-slate-400 text-sm">Loved by 10,000+ job seekers</p>
            </div>
          </div>
        </div>

        {/* Preview mockup */}
        <div className="relative max-w-4xl mx-auto mt-16 animate-fade-in-up delay-500">
          <div className="relative rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl shadow-slate-900">
            <div className="bg-slate-800/50 px-4 py-3 flex items-center gap-2 border-b border-slate-700/50">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="flex-1 mx-4 bg-slate-700/50 rounded-md h-5 text-xs text-slate-500 flex items-center px-3">
                resumeai.app/builder
              </div>
            </div>
            <div className="bg-slate-900 p-6 min-h-[320px] flex gap-6">
              {/* Form side */}
              <div className="w-2/5 space-y-3">
                <div className="h-4 bg-slate-700/60 rounded w-1/2" />
                <div className="space-y-2">
                  <div className="h-8 bg-slate-800 border border-slate-700 rounded-lg" />
                  <div className="h-8 bg-slate-800 border border-slate-700 rounded-lg" />
                  <div className="h-20 bg-slate-800 border border-slate-700 rounded-lg" />
                </div>
                <div className="h-8 bg-gradient-to-r from-brand-500/30 to-accent-500/30 border border-brand-500/30 rounded-lg flex items-center justify-center gap-2">
                  <Sparkles className="w-3 h-3 text-brand-400" />
                  <span className="text-xs text-brand-400">Enhance with AI</span>
                </div>
                <div className="space-y-2 pt-2">
                  {[80, 60, 90, 70].map((w, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="h-2 bg-slate-700 rounded flex-1">
                        <div
                          className="h-2 bg-gradient-to-r from-brand-500 to-accent-500 rounded"
                          style={{ width: `${w}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Divider */}
              <div className="w-px bg-slate-700/50" />
              {/* Resume preview side */}
              <div className="flex-1 bg-white rounded-lg p-4 space-y-3">
                <div className="text-center space-y-1">
                  <div className="h-4 bg-slate-800 rounded w-2/3 mx-auto" />
                  <div className="h-2 bg-slate-200 rounded w-1/2 mx-auto" />
                  <div className="h-2 bg-slate-200 rounded w-3/5 mx-auto" />
                </div>
                <div className="border-t border-slate-200 pt-2 space-y-1">
                  <div className="h-3 bg-brand-200 rounded w-1/3" />
                  <div className="h-2 bg-slate-100 rounded w-full" />
                  <div className="h-2 bg-slate-100 rounded w-5/6" />
                  <div className="h-2 bg-slate-100 rounded w-4/5" />
                </div>
                <div className="border-t border-slate-200 pt-2 space-y-1">
                  <div className="h-3 bg-brand-200 rounded w-1/4" />
                  <div className="h-2 bg-slate-100 rounded w-3/4" />
                  <div className="h-2 bg-slate-100 rounded w-2/3" />
                </div>
                <div className="border-t border-slate-200 pt-2 flex gap-2 flex-wrap">
                  {[40, 55, 35, 60, 45].map((w, i) => (
                    <div
                      key={i}
                      className="h-4 bg-brand-100 border border-brand-200 rounded-full"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 bg-gradient-to-r from-brand-500 to-accent-500 rounded-xl px-4 py-2 shadow-lg animate-float">
            <div className="flex items-center gap-2 text-white text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              AI Enhanced
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything you need to stand out
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              From AI-powered content to beautiful templates — we handle the hard parts so you can
              focus on what matters.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                color: "from-brand-500 to-accent-500",
                bg: "bg-brand-500/10 border-brand-500/20",
                title: "AI Content Enhancement",
                desc: "Our AI rewrites your bullet points to be impactful, quantified, and ATS-optimized — in one click.",
              },
              {
                icon: Eye,
                color: "from-green-500 to-teal-500",
                bg: "bg-green-500/10 border-green-500/20",
                title: "Live Preview",
                desc: "See your resume update in real-time as you type. No more guessing what the final result will look like.",
              },
              {
                icon: FileText,
                color: "from-purple-500 to-pink-500",
                bg: "bg-purple-500/10 border-purple-500/20",
                title: "Professional Templates",
                desc: "Choose from Modern, Classic, and Minimal templates — all designed to impress hiring managers.",
              },
              {
                icon: Download,
                color: "from-orange-500 to-red-500",
                bg: "bg-orange-500/10 border-orange-500/20",
                title: "One-Click PDF Export",
                desc: "Download a pixel-perfect PDF ready to send to employers. Works on any device.",
              },
              {
                icon: Zap,
                color: "from-yellow-500 to-orange-500",
                bg: "bg-yellow-500/10 border-yellow-500/20",
                title: "ATS-Optimized",
                desc: "Every template is built to pass Applicant Tracking Systems — the gatekeepers of modern hiring.",
              },
              {
                icon: Shield,
                color: "from-slate-400 to-slate-500",
                bg: "bg-slate-500/10 border-slate-500/20",
                title: "Private & Secure",
                desc: "No account required. Your data stays in your browser — never stored on our servers.",
              },
            ].map((feat, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${feat.bg} border flex items-center justify-center mb-4`}
                >
                  <feat.icon
                    className={`w-6 h-6 bg-gradient-to-br ${feat.color} bg-clip-text`}
                    style={{ color: "transparent" }}
                  />
                  <feat.icon className={`w-6 h-6 absolute opacity-0`} />
                  <div className={`bg-gradient-to-br ${feat.color} p-0`}>
                    <feat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{feat.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How it works</h2>
            <p className="text-slate-400 text-lg">From zero to interview-ready in 4 simple steps</p>
          </div>

          <div className="space-y-0">
            {[
              {
                step: "01",
                title: "Fill in your details",
                desc: "Enter your personal info, work experience, education, and skills using our guided multi-step form.",
              },
              {
                step: "02",
                title: "Enhance with AI",
                desc: "Hit the AI Enhance button and watch your content transform into powerful, results-driven descriptions.",
              },
              {
                step: "03",
                title: "Choose your template",
                desc: "Pick from Modern, Classic, or Minimal designs. See the live preview update instantly.",
              },
              {
                step: "04",
                title: "Export your resume",
                desc: "Download a high-quality PDF or print directly. Ready to send to your dream employer.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start py-8 border-b border-slate-800/50 last:border-0">
                <div className="text-5xl font-black text-slate-800 tabular-nums w-16 shrink-0 leading-none">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative p-12 rounded-3xl bg-gradient-to-br from-brand-500/10 via-accent-500/10 to-brand-500/5 border border-brand-500/20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 to-accent-500/5 animate-gradient" />
            <div className="relative">
              <h2 className="text-4xl font-bold text-white mb-4">
                Your next job starts here
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Join thousands of job seekers who have landed interviews using ResumeAI.
                It&apos;s free, fast, and incredibly powerful.
              </p>
              <Link
                href="/builder"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-bold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-brand-500/30"
              >
                <Sparkles className="w-5 h-5" />
                Build My Resume Now
              </Link>
              <p className="text-slate-500 text-sm mt-4">Free forever · No account required</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-white">ResumeAI</span>
          </div>
          <p className="text-slate-500 text-sm">
            Built with Next.js & AI · &copy; 2024 ResumeAI
          </p>
        </div>
      </footer>
    </main>
  );
}
