import type { Metadata } from "next";
import ReviewHelper, { type ReviewMaker, type ReviewPart, type ReviewPreset } from "@/components/ReviewHelper";
import Brand from "@/components/Brand";
import { getCatalogOrEmpty } from "@/lib/catalog";
import { COMMON_MAKERS, LANGS, type Lang } from "@/lib/reviewPhrases";
import type { Part } from "@/lib/types";

/// The page the counter QR opens. It helps a customer put their own visit
/// into words for Google; it never posts anything itself. Not for search engines.

export const metadata: Metadata = {
  title: "Review us on Google",
  robots: { index: false, follow: false },
  alternates: { canonical: "/review" },
};

// Reads ?lang= and ?type=, so it is built per visit. The parts list behind it is cached.
export const dynamic = "force-dynamic";

const TOP_MODELS = 20;

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ lang?: string; type?: string }> }) {
  const sp = await searchParams;
  const catalog = await getCatalogOrEmpty();

  const parts: ReviewPart[] = catalog.types.map((t) => ({ slug: t.slug, label: t.name }));

  // The shop's own car makers first (busiest first, with their models), then
  // the other makers sold in India, so any car can be tapped. Bike makers stay out.
  const makers: ReviewMaker[] = catalog.makers
    .filter((m) => !m.bike)
    .map((m) => ({ name: m.name, models: modelsFor(catalog.parts.filter((p) => p.makerSlug === m.slug)) }));
  for (const name of COMMON_MAKERS) {
    if (!makers.some((m) => m.name.toLowerCase() === name.toLowerCase())) makers.push({ name, models: [] });
  }

  // A part page can link here with its type already chosen.
  const type = parts.find((p) => p.slug === sp.type)?.slug;
  const lang = LANGS.some((l) => l.id === sp.lang) ? (sp.lang as Lang) : null;
  const preset: ReviewPreset = { parts: type ? [type] : [], maker: null, model: null, lang };

  return (
    <main className="min-h-dvh bg-paper text-ink">
      <div className="mx-auto max-w-xl px-4 pt-5 pb-10">
        <Brand compact />
        <div className="mt-6">
          <ReviewHelper parts={parts} makers={makers} preset={preset} />
        </div>
      </div>
    </main>
  );
}

/// Words in the shop's names that describe the variant or the fitting, not the car.
const NOT_MODEL = new Set([
  "CRDI", "CRD", "PTL", "PETROL", "DIESEL", "DSL", "LH", "RH", "FR", "FRT", "FRONT", "REAR", "RR", "BS6", "BS-6", "BS4", "BS-4",
  "PIN", "WIRE", "O/M", "N/M", "OLD", "NEW", "MODEL", "AT", "MT", "AC", "NON", "TYPE", "VVT", "K-SERIES", "MPFI",
]);
/// Second words that belong to the model name ("Wagon R", "Grand i10", "Ace Gold").
const MODEL_TAIL = new Set(["R", "GRAND", "DZIRE", "NEO", "GOLD", "PLUS", "ELITE", "NIOS", "MAX", "SPORT", "CROSS", "BREZZA", "XL", "X"]);

/// Shop spellings → the name people search with.
const MODEL_FIX: Record<string, string> = {
  Elentra: "Elantra",
  Xing: "Santro Xing",
  Santafe: "Santa Fe",
  "I-10": "i10",
  "I-20": "i20",
  "I-10 Grand": "Grand i10",
  "I-20 Elite": "Elite i20",
};

/// "ACCENT CRDI FR / LH" → "Accent"; "WAGON R VXI" → "Wagon R". Busiest first.
function modelsFor(parts: Part[]): string[] {
  const count = new Map<string, { name: string; n: number }>();
  for (const p of parts) {
    const words = (p.car || p.name)
      .toUpperCase()
      .replace(/\(.*?\)/g, " ")
      .split(/[\s,/]+/)
      .filter(Boolean);
    const first = words[0];
    if (!first || NOT_MODEL.has(first) || /^\d+(\.\d+)?$/.test(first) || first.length < 2 || /[^A-Z0-9-]/.test(first)) continue;
    const second = words[1];
    const raw = second && MODEL_TAIL.has(second) ? `${first} ${second}` : first;
    const titled = raw
      .toLowerCase()
      .replace(/(^|[\s-])([a-z])/g, (_m, sep, ch) => sep + ch.toUpperCase());
    const name = MODEL_FIX[titled] ?? titled;
    const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
    const e = count.get(key) ?? { name, n: 0 };
    e.n++;
    count.set(key, e);
  }
  return [...count.values()]
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name))
    .slice(0, TOP_MODELS)
    .map((e) => e.name);
}
