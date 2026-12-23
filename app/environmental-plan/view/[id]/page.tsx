import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

// If your data file lives elsewhere, change this import path.
import { environmentalDocuments } from "../../data";

export function generateStaticParams() {
  return environmentalDocuments.map((doc) => ({ id: doc.id }));
}

export default async function ViewDocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = environmentalDocuments.find((d) => d.id === id);

  if (!doc) notFound();

  return (
    <main className="flex h-screen flex-col bg-[#090909]">
      <header className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <div>
          <h1
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-2xl text-white md:text-3xl"
          >
            {doc.title}
          </h1>
          <p className="mt-1 text-sm text-white/50">
            {doc.issuer} · Ref: {doc.reference}
          </p>
        </div>

        <Link
          href="/environmental-plan"
          className="group flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-sm text-white transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
        >
          <ArrowLeft
            size={16}
            className="transition group-hover:-translate-x-1"
          />
          Back
        </Link>
      </header>

      {/* toolbar=0 hides the browser's PDF toolbar (including download/print) */}
      <iframe
        src={`${doc.file}#toolbar=0&navpanes=0`}
        title={doc.title}
        className="w-full flex-1 bg-white"
      />
    </main>
  );
}
