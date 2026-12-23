import { ExternalLink, FileText } from "lucide-react";

// If your data file lives elsewhere, change this import path.
import { environmentalDocuments } from "./data";

export default function EnvironmentalViewer() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {environmentalDocuments.map((doc) => (
        <article
          key={doc.id}
          className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-all duration-300 hover:border-[#D4AF37]/60"
        >
          <div className="flex items-start gap-4">
            <FileText size={28} className="mt-1 shrink-0 text-[#D4AF37]" />

            <div>
              <h3
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-3xl text-white"
              >
                {doc.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">
                {doc.issuer} · {doc.date}
              </p>
              <p className="mt-1 text-sm text-white/40">Ref: {doc.reference}</p>
            </div>
          </div>

          <p className="mt-6 flex-1 leading-7 text-white/70">
            {doc.description}
          </p>

          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              {doc.pages} pages
            </span>

            <a
              href={`/environmental-plan/view/${doc.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#E0BC4B]"
            >
              View Document
              <ExternalLink size={16} />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
