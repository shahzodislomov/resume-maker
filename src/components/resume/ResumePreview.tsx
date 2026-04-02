// "use client";

// import { useState } from "react";
// import { Download, Printer } from "lucide-react";
// import type { ResumeData, ResumeTemplate } from "@/types/resume";
// import { ModernTemplate } from "./ModernTemplate";
// import { ClassicTemplate } from "./ClassicTemplate";
// import { MinimalTemplate } from "./MinimalTemplate";

// interface Props {
//   data: ResumeData;
//   template: ResumeTemplate;
//   onTemplateChange: (t: ResumeTemplate) => void;
//   scale?: number;
// }

// const TEMPLATES: { id: ResumeTemplate; label: string; desc: string }[] = [
//   { id: "modern", label: "Modern", desc: "Dark header, skill bars" },
//   { id: "classic", label: "Classic", desc: "Traditional, serif" },
//   { id: "minimal", label: "Minimal", desc: "Clean, timeline layout" },
// ];

// export function ResumePreview({ data, template, onTemplateChange, scale = 1 }: Props) {
//   const [isDownloading, setIsDownloading] = useState(false);
//   const [downloadError, setDownloadError] = useState<string | null>(null);

//   const handlePrint = () => {
//     window.print();
//   };

//   const handleDownloadPDF = async () => {
//     const resumeElement = document.getElementById("resume-output");
//     const scaledWrapper = resumeElement?.parentElement as HTMLElement | null;

//     if (!resumeElement) {
//       setDownloadError("Resume preview is not ready yet. Please try again.");
//       return;
//     }

//     setDownloadError(null);
//     setIsDownloading(true);

//     const originalTransform = scaledWrapper?.style.transform ?? "";
//     const originalTransformOrigin = scaledWrapper?.style.transformOrigin ?? "";
//     let exportContainer: HTMLDivElement | null = null;

//     try {
//       if (scaledWrapper) {
//         scaledWrapper.style.transform = "none";
//         scaledWrapper.style.transformOrigin = "top left";
//       }

//       const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
//         import("html2canvas"),
//         import("jspdf"),
//       ]);

//       const clonedResume = resumeElement.cloneNode(true) as HTMLElement;
//       exportContainer = document.createElement("div");
//       exportContainer.style.position = "fixed";
//       exportContainer.style.left = "-10000px";
//       exportContainer.style.top = "0";
//       exportContainer.style.width = `${resumeElement.scrollWidth}px`;
//       exportContainer.style.background = "#ffffff";
//       exportContainer.style.padding = "0";
//       exportContainer.style.margin = "0";
//       exportContainer.style.zIndex = "-1";
//       exportContainer.appendChild(clonedResume);
//       document.body.appendChild(exportContainer);

//       const canvas = await html2canvas(clonedResume, {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: "#ffffff",
//         allowTaint: true,
//         foreignObjectRendering: false,
//         logging: false,
//         width: clonedResume.scrollWidth,
//         windowWidth: clonedResume.scrollWidth,
//         windowHeight: clonedResume.scrollHeight,
//         // onclone: (doc) => {
//         //   const exportResume = doc.getElementById("resume-output");
//         //   const iconMap: Record<string, string> = {
//         //     mail: "✉",
//         //     phone: "☎",
//         //     "map-pin": "📍",
//         //     globe: "🌐",
//         //     "link-2": "🔗",
//         //   };

//         //   if (!exportResume) {
//         //     return;
//         //   }

//         //   exportResume.style.transform = "none";
//         //   exportResume.style.transformOrigin = "unset";

//         //   exportResume.querySelectorAll<HTMLElement>("[data-icon]").forEach((element) => {
//         //     const icon = element.getAttribute("data-icon") ?? "";
//         //     const svg = element.querySelector("svg");

//         //     if (!svg) {
//         //       return;
//         //     }

//         //     const replacement = doc.createElement("span");
//         //     replacement.setAttribute("aria-hidden", "true");
//         //     replacement.textContent = iconMap[icon] ?? "";
//         //     replacement.style.fontSize = "11px";
//         //     replacement.style.lineHeight = "1";
//         //     replacement.style.display = "inline-block";
//         //     replacement.style.verticalAlign = "middle";
//         //     replacement.style.marginRight = "4px";
//         //     replacement.style.flexShrink = "0";

//         //     svg.remove();
//         //     element.prepend(replacement);
//         //   });
//         // }
//         onclone: (doc) => {
//   const exportResume = doc.getElementById("resume-output");
//   if (!exportResume) return;

//   exportResume.style.transform = "none";
//   exportResume.style.transformOrigin = "unset";
//   // Fix skill bars being rendered as underlines
// exportResume.querySelectorAll(".h-1").forEach((el) => {
//   (el as HTMLElement).style.textDecoration = "none";
//   (el as HTMLElement).style.display = "block";
//   (el as HTMLElement).style.height = "4px";
//   (el as HTMLElement).style.borderRadius = "9999px";
//   (el as HTMLElement).style.overflow = "hidden";
// });

// exportResume.querySelectorAll(".h-full.bg-\\[\\#334155\\]").forEach((el) => {
//   (el as HTMLElement).style.textDecoration = "none";
//   (el as HTMLElement).style.display = "block";
//   (el as HTMLElement).style.height = "4px";
//   (el as HTMLElement).style.borderRadius = "9999px";
// });

//   const iconMap: Record<string, string> = {
//     "mail": "✉",
//     "phone": "☎",
//     "map-pin": "📍",
//     "globe": "🌐",
//     "link-2": "🔗",
//   };

//   // Replace icons using the data-icon attribute you added
//   doc.querySelectorAll("[data-icon]").forEach((el) => {
//     const iconKey = el.getAttribute("data-icon") ?? "";
//     const svg = el.querySelector("svg");
//     if (!svg) return;

//     const iconSpan = doc.createElement("span");
//     iconSpan.textContent = iconMap[iconKey] ?? "";
//     iconSpan.style.cssText = "font-size:11px;margin-right:2px;vertical-align:middle;line-height:1;display:inline-block;";
//     svg.replaceWith(iconSpan);
//   });

//   // Remove any remaining SVGs (skill bars etc have none, but just in case)
//   exportResume.querySelectorAll("svg").forEach((svg) => svg.remove());
// },
//       });

//       const pdf = new jsPDF({
//         orientation: "portrait",
//         unit: "pt",
//         format: "a4",
//       });

//       const pageWidth = pdf.internal.pageSize.getWidth();
//       const pageHeight = pdf.internal.pageSize.getHeight();
//       const fileNameBase =
//         data.personalInfo.fullName
//           .trim()
//           .toLowerCase()
//           .replace(/[^a-z0-9]+/g, "-")
//           .replace(/^-+|-+$/g, "") || "resume";
//       const pageHeightInCanvasPx = Math.floor((canvas.width * pageHeight) / pageWidth);
//       // const totalPages = Math.max(1, Math.ceil((canvas.height - 10) / pageHeightInCanvasPx));
//       const contentHeight = (canvas.height / canvas.width) * pageWidth;
//       const totalPages = Math.max(1, Math.ceil((contentHeight - 1) / pageHeight));

//       for (let pageIndex = 0; pageIndex < totalPages; pageIndex += 1) {
//         const renderedHeight = pageIndex * pageHeightInCanvasPx;
//         const remainingHeight = canvas.height - renderedHeight;

//         if (remainingHeight <= 0) {
//           break;
//         }

//         const sliceHeight = Math.min(pageHeightInCanvasPx, remainingHeight);
//         const pageCanvas = document.createElement("canvas");
//         pageCanvas.width = canvas.width;
//         pageCanvas.height = sliceHeight;

//         const pageContext = pageCanvas.getContext("2d");

//         if (!pageContext) {
//           throw new Error("Unable to prepare PDF page");
//         }

//         pageContext.fillStyle = "#ffffff";
//         pageContext.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
//         pageContext.drawImage(
//           canvas,
//           0,
//           renderedHeight,
//           canvas.width,
//           sliceHeight,
//           0,
//           0,
//           canvas.width,
//           sliceHeight
//         );

//         const pageImageData = pageCanvas.toDataURL("image/png");
//         const renderedPageHeight = (sliceHeight * pageWidth) / canvas.width;

//         if (pageIndex > 0) {
//           pdf.addPage();
//         }

//         pdf.addImage(
//           pageImageData,
//           "PNG",
//           0,
//           0,
//           pageWidth,
//           renderedPageHeight,
//           undefined,
//           "FAST"
//         );
//       }

//       pdf.save(`${fileNameBase}.pdf`);
//     } catch (error) {
//       console.error("PDF download failed:", error);
//       setDownloadError("Couldn't generate the PDF. Please try again.");
//     } finally {
//       exportContainer?.remove();
//       if (scaledWrapper) {
//         scaledWrapper.style.transform = originalTransform;
//         scaledWrapper.style.transformOrigin = originalTransformOrigin;
//       }
//       setIsDownloading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col h-full">
//       <div className="flex items-center gap-2 mb-4 flex-wrap no-print">
//         <span className="text-xs text-slate-400 mr-1">Template:</span>
//         {TEMPLATES.map((t) => (
//           <button
//             key={t.id}
//             onClick={() => onTemplateChange(t.id)}
//             className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
//               template === t.id
//                 ? "bg-brand-500/20 border border-brand-500/40 text-brand-300"
//                 : "bg-slate-800 border border-slate-700 text-slate-400 hover:border-slate-600"
//             }`}
//           >
//             {t.label}
//           </button>
//         ))}
//         <div className="flex-1" />
//         <button
//           onClick={handlePrint}
//           className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs hover:border-slate-600 transition-colors"
//         >
//           <Printer className="w-3 h-3" />
//           Print
//         </button>
//         <button
//           onClick={handleDownloadPDF}
//           disabled={isDownloading}
//           className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
//         >
//           <Download className="w-3 h-3" />
//           {isDownloading ? "Generating PDF..." : "Download PDF"}
//         </button>
//       </div>

//       {downloadError && (
//         <p className="mb-3 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300 no-print">
//           {downloadError}
//         </p>
//       )}

//       <div className="flex-1 overflow-auto rounded-xl border border-slate-700 bg-slate-800">
//         <div className="flex w-full justify-center px-6 py-6">
//           <div
//             className="origin-top-left shrink-0 shadow-2xl shadow-slate-950/30"
//             style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
//           >
//             {template === "modern" && <ModernTemplate data={data} />}
//             {template === "classic" && <ClassicTemplate data={data} />}
//             {template === "minimal" && <MinimalTemplate data={data} />}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import { Download, Printer } from "lucide-react";
import type { ResumeData, ResumeTemplate } from "@/types/resume";
import { ModernTemplate } from "./ModernTemplate";
import { ClassicTemplate } from "./ClassicTemplate";
import { MinimalTemplate } from "./MinimalTemplate";

interface Props {
  data: ResumeData;
  template: ResumeTemplate;
  onTemplateChange: (t: ResumeTemplate) => void;
  scale?: number;
}

const TEMPLATES: { id: ResumeTemplate; label: string; desc: string }[] = [
  { id: "modern", label: "Modern", desc: "Dark header, skill bars" },
  { id: "classic", label: "Classic", desc: "Traditional, serif" },
  { id: "minimal", label: "Minimal", desc: "Clean, timeline layout" },
];

export function ResumePreview({ data, template, onTemplateChange, scale = 1 }: Props) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    const resumeElement = document.getElementById("resume-output");
    const scaledWrapper = resumeElement?.parentElement as HTMLElement | null;

    if (!resumeElement) {
      setDownloadError("Resume preview is not ready yet. Please try again.");
      return;
    }

    setDownloadError(null);
    setIsDownloading(true);

    const originalTransform = scaledWrapper?.style.transform ?? "";
    const originalTransformOrigin = scaledWrapper?.style.transformOrigin ?? "";
    try {
  if (scaledWrapper) {
    scaledWrapper.style.transform = "none";
    scaledWrapper.style.transformOrigin = "top left";
  }

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);

  const canvas = await html2canvas(resumeElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    allowTaint: true,
    foreignObjectRendering: false,
    logging: false,
    width: resumeElement.scrollWidth,
    windowWidth: resumeElement.scrollWidth,
    windowHeight: resumeElement.scrollHeight,
    onclone: (doc) => {
      const exportResume = doc.getElementById("resume-output");
      if (!exportResume) return;

      exportResume.style.transform = "none";
      exportResume.style.transformOrigin = "unset";

      exportResume.querySelectorAll<SVGElement>("svg").forEach((icon) => {
        icon.style.display = "inline-block";
        icon.style.verticalAlign = "middle";
        icon.style.transform = "translateY(3px)";
      });
    },
  });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const fileNameBase =
        data.personalInfo.fullName
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") || "resume";

      const pageHeightInCanvasPx = Math.floor((canvas.width * pageHeight) / pageWidth);
      const contentHeight = (canvas.height / canvas.width) * pageWidth;
      const totalPages = Math.max(1, Math.ceil((contentHeight - 1) / pageHeight));

      for (let pageIndex = 0; pageIndex < totalPages; pageIndex += 1) {
        const renderedHeight = pageIndex * pageHeightInCanvasPx;
        const remainingHeight = canvas.height - renderedHeight;

        if (remainingHeight <= 0) break;

        const sliceHeight = Math.min(pageHeightInCanvasPx, remainingHeight);
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = sliceHeight;

        const pageContext = pageCanvas.getContext("2d");
        if (!pageContext) throw new Error("Unable to prepare PDF page");

        pageContext.fillStyle = "#ffffff";
        pageContext.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        pageContext.drawImage(
          canvas,
          0, renderedHeight,
          canvas.width, sliceHeight,
          0, 0,
          canvas.width, sliceHeight
        );

        const pageImageData = pageCanvas.toDataURL("image/png");
        const renderedPageHeight = (sliceHeight * pageWidth) / canvas.width;

        if (pageIndex > 0) pdf.addPage();

        pdf.addImage(pageImageData, "PNG", 0, 0, pageWidth, renderedPageHeight, undefined, "FAST");
      }

      pdf.save(`${fileNameBase}.pdf`);
    } catch (error) {
      console.error("PDF download failed:", error);
      setDownloadError("Couldn't generate the PDF. Please try again.");
    } finally {
      if (scaledWrapper) {
        scaledWrapper.style.transform = originalTransform;
        scaledWrapper.style.transformOrigin = originalTransformOrigin;
      }
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4 flex-wrap no-print">
        <span className="text-xs text-slate-400 mr-1">Template:</span>
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => onTemplateChange(t.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${template === t.id
                ? "bg-brand-500/20 border border-brand-500/40 text-brand-300"
                : "bg-slate-800 border border-slate-700 text-slate-400 hover:border-slate-600"
              }`}
          >
            {t.label}
          </button>
        ))}
        <div className="flex-1" />
        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs hover:border-slate-600 transition-colors"
        >
          <Printer className="w-3 h-3" />
          Print
        </button>
        <button
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          <Download className="w-3 h-3" />
          {isDownloading ? "Generating PDF..." : "Download PDF"}
        </button>
      </div>

      {downloadError && (
        <p className="mb-3 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300 no-print">
          {downloadError}
        </p>
      )}

      <div className="flex-1 overflow-auto rounded-xl border border-slate-700 bg-slate-800">
        <div className="flex w-full justify-center px-6 py-6">
          <div
            className="origin-top-left shrink-0 shadow-2xl shadow-slate-950/30"
            style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
          >
            {template === "modern" && <ModernTemplate data={data} />}
            {template === "classic" && <ClassicTemplate data={data} />}
            {template === "minimal" && <MinimalTemplate data={data} />}
          </div>
        </div>
      </div>
    </div>
  );
}
