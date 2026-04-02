# ResumeAI

ResumeAI is a Next.js resume builder that lets users fill out a multi-step form, preview their resume live, enhance content with AI, and export the result as a PDF.

## Features

- Multi-step resume builder for:
  - personal info
  - experience
  - education
  - skills
  - projects
- Live preview with multiple templates
- AI-assisted summary and experience enhancement
- Client-side PDF export
- Responsive landing page and builder UI

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- `lucide-react`
- `html2canvas`
- `jspdf`

## Project Structure

```text
src/
  app/
    api/enhance/route.ts     AI enhancement endpoint
    builder/
      BuilderClient.tsx      Main resume builder UI
      page.tsx               Builder route
    globals.css              Global styles
    layout.tsx               Root layout
    page.tsx                 Landing page
  components/
    form/                    Builder form sections
    resume/                  Resume templates and preview
  store/
    resumeStore.ts           Client-side resume state
  types/
    resume.ts                Resume data types and steps
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Environment Variables

Create a `.env.local` file if you want real AI enhancement:

```bash
OPENAI_API_KEY=your_api_key_here
```

Without `OPENAI_API_KEY`, the app falls back to mock enhancement behavior in [`src/app/api/enhance/route.ts`](./src/app/api/enhance/route.ts).

## How It Works

### Resume State

The builder uses a client-side store in [`src/store/resumeStore.ts`](./src/store/resumeStore.ts) to manage resume data and template selection.

### AI Enhancement

The API route at [`src/app/api/enhance/route.ts`](./src/app/api/enhance/route.ts) handles:

- summary enhancement
- experience enhancement
- full resume enhancement

If an OpenAI API key is available, it calls the OpenAI API. Otherwise it returns mock/fallback generated content.

### PDF Export

PDF export is handled in [`src/components/resume/ResumePreview.tsx`](./src/components/resume/ResumePreview.tsx) using `html2canvas` and `jspdf`.

## Templates

Current resume templates:

- Modern
- Classic
- Minimal

Template components live in:

- [`src/components/resume/ModernTemplate.tsx`](./src/components/resume/ModernTemplate.tsx)
- [`src/components/resume/ClassicTemplate.tsx`](./src/components/resume/ClassicTemplate.tsx)
- [`src/components/resume/MinimalTemplate.tsx`](./src/components/resume/MinimalTemplate.tsx)

## Notes

- PDF export is client-side, so rendering may vary slightly depending on browser behavior.
- AI enhancement requires a valid OpenAI API key for live results.

## License

This project is private unless you choose to publish it under your own license.
