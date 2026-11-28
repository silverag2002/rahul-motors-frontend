"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronDown, Mic, Pencil, RotateCcw } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SHOP, whatsappLink } from "@/lib/shop";
import { LANGS, LINES, LINES_SHOWN, OPENERS, UI, joinParts, type Ctx, type Lang } from "@/lib/reviewPhrases";

export type ReviewPart = { slug: string; label: string };
export type ReviewMaker = { name: string; models: string[] };
export type ReviewPreset = {
  parts: string[];
  maker: string | null;
  model: string | null;
  lang: Lang | null;
};

const MAX_LINES = 3;
const LANG_KEY = "rm-review-lang";

const noSubscribe = () => () => {};
function readSavedLang(): Lang | null {
  const v = localStorage.getItem(LANG_KEY);
  return LANGS.some((l) => l.id === v) ? (v as Lang) : null;
}
/// Part types shown before "All part types".
const TYPES_SHOWN = 12;

type Picks = {
  lang: Lang;
  picked: string[];
  ownPart: string | null;
  maker: string | null;
  ownMaker: string | null;
  model: string | null;
  ownModel: string | null;
  brand: string | null;
  ownBrand: string | null;
};

/// Tap-to-build review: the customer picks what they bought, the car, the
/// make and up to three lines that are true for them. Nothing is ticked for
/// them. One button copies the text and opens Google, where they give the
/// stars, paste and post it themselves.
export default function ReviewHelper({
  parts,
  makers,
  preset,
}: {
  parts: ReviewPart[];
  makers: ReviewMaker[];
  preset: ReviewPreset;
}) {
  const brands: string[] = [];
  // Language: the one chosen now, else the one on the link, else the last visit's.
  const saved = useSyncExternalStore(noSubscribe, readSavedLang, () => null);
  const [chosen, setChosen] = useState<Lang | null>(preset.lang);
  const lang: Lang = chosen ?? saved ?? "en";
  const [picked, setPicked] = useState<string[]>(preset.parts);
  const [ownPart, setOwnPart] = useState<string | null>(null);
  const [maker, setMaker] = useState<string | null>(preset.maker);
  const [ownMaker, setOwnMaker] = useState<string | null>(null);
  const [model, setModel] = useState<string | null>(preset.model);
  const [ownModel, setOwnModel] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [allTypes, setAllTypes] = useState(false);
  const [ownBrand, setOwnBrand] = useState<string | null>(null);
  const [ticked, setTicked] = useState<string[]>([]);
  const [allLines, setAllLines] = useState(false);
  // Which of the three opening sentences; picked at random on the first tap.
  const [opener, setOpener] = useState<number | null>(null);
  const [edited, setEdited] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const boxRef = useRef<HTMLTextAreaElement>(null);


  const t = UI[lang];
  const picks: Picks = { lang, picked, ownPart, maker, ownMaker, model, ownModel, brand, ownBrand };
  const ctx = makeCtx(picks, parts);

  const built = useMemo(() => {
    const words = partWords(picks, parts);
    const theBrand = ctx.brand;
    // "a Bosch fuel pump": the make goes before a single part.
    const withBrand = words.length === 1 && theBrand ? [`${theBrand} ${words[0]}`] : words;
    const what = lang === "en" ? withBrand.map(article) : withBrand;
    const out: string[] = [];
    if (what.length) out.push(OPENERS[lang][opener ?? 0](joinParts(lang, what), ctx.car));
    // The first sentence already names the part and car; saying them again
    // in the next line reads like keyword stuffing.
    const lineCtx: Ctx = what.length ? { ...ctx, part: null, car: null } : ctx;
    for (const id of ticked) {
      const line = LINES.find((l) => l.id === id);
      if (line) out.push(line.text[lang](lineCtx));
    }
    return out.join(" ");
    // picks and ctx are rebuilt from these each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked, ownPart, maker, ownMaker, model, ownModel, brand, ownBrand, ticked, lang, opener, parts]);

  const text = edited ?? built;
  const hasText = text.trim().length > 0;
  const makerEntry = makers.find((m) => m.name === maker) ?? null;
  const shownLines = allLines ? LINES : LINES.slice(0, LINES_SHOWN);
  // A ticked line stays in view when the list is folded.
  const hiddenTicked = allLines ? [] : LINES.slice(LINES_SHOWN).filter((l) => ticked.includes(l.id));
  const showBrand = picked.length > 0 || !!ownPart?.trim();

  function changed() {
    setEdited(null);
    setCopied(false);
    setOpener((o) => o ?? Math.floor(Math.random() * OPENERS.en.length));
  }

  function chooseLang(l: Lang) {
    setChosen(l);
    changed();
    localStorage.setItem(LANG_KEY, l);
  }

  function togglePart(slug: string) {
    changed();
    setPicked((cur) => (cur.includes(slug) ? cur.filter((x) => x !== slug) : [...cur, slug]));
  }

  function chooseMaker(name: string) {
    changed();
    setOwnMaker(null);
    setModel(null);
    setOwnModel(null);
    setMaker((cur) => (cur === name ? null : name));
  }

  function toggleLine(id: string) {
    changed();
    setTicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= MAX_LINES ? cur : [...cur, id]));
  }

  function startAgain() {
    setPicked([]);
    setOwnPart(null);
    setMaker(null);
    setOwnMaker(null);
    setModel(null);
    setOwnModel(null);
    setBrand(null);
    setOwnBrand(null);
    setTicked([]);
    changed();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Runs inside the tap itself (before the link opens): phones only let a page
  // write to the clipboard during a tap.
  function copyNow() {
    const value = text.trim();
    if (!value) return;
    let ok = false;
    try {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, value.length);
      ok = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch {
      ok = false;
    }
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value).catch(() => {});
    setCopied(ok || !!navigator.clipboard);
  }

  return (
    <>
      <div className="space-y-7 pb-48">
        <div role="tablist" aria-label="Language" className="grid grid-cols-4 gap-1 rounded-[14px] bg-sunken p-1">
          {LANGS.map((l) => (
            <button
              key={l.id}
              role="tab"
              aria-selected={lang === l.id}
              onClick={() => chooseLang(l.id)}
              className={`rounded-[10px] py-2.5 text-sm font-semibold transition-colors ${
                lang === l.id ? "bg-raised text-ink" : "text-ink-3"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div>
          <h1 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em]">{t.title}</h1>
          <p className="mt-1 text-ink-3">{t.sub}</p>
        </div>

        <Section title={t.bought}>
          <div className="flex flex-wrap gap-2">
            {(allTypes ? parts : parts.slice(0, TYPES_SHOWN).concat(parts.filter((p, i) => i >= TYPES_SHOWN && picked.includes(p.slug)))).map((p) => (
              <Chip key={p.slug} on={picked.includes(p.slug)} onClick={() => togglePart(p.slug)}>
                {p.label}
              </Chip>
            ))}
            {parts.length > TYPES_SHOWN && (
              <button
                onClick={() => setAllTypes((v) => !v)}
                className="flex shrink-0 items-center gap-1 rounded-[12px] px-2 py-2 text-[15px] font-semibold text-ink-2"
              >
                <ChevronDown size={16} className={`transition-transform ${allTypes ? "rotate-180" : ""}`} />
                {allTypes ? t.fewerTypes : t.allTypes}
              </button>
            )}
            <TypeChip
              label={t.other}
              on={ownPart !== null}
              onClick={() => {
                changed();
                setOwnPart(ownPart === null ? "" : null);
              }}
            />
          </div>
          {ownPart !== null && (
            <OwnInput value={ownPart} placeholder={t.typePart} onChange={(v) => { changed(); setOwnPart(v); }} />
          )}
        </Section>

        <Section title={t.car}>
          <Row>
            {makers.map((m) => (
              <Chip key={m.name} on={maker === m.name && ownMaker === null} onClick={() => chooseMaker(m.name)}>
                <span className="whitespace-nowrap">{m.name}</span>
              </Chip>
            ))}
            <TypeChip
              label={t.other}
              on={ownMaker !== null}
              onClick={() => {
                changed();
                setMaker(null);
                setModel(null);
                setOwnMaker(ownMaker === null ? "" : null);
              }}
            />
          </Row>
          {ownMaker !== null && (
            <OwnInput value={ownMaker} placeholder={t.typeCar} onChange={(v) => { changed(); setOwnMaker(v); }} />
          )}

          {(maker || ownMaker?.trim()) && (
            <div className="mt-3">
              <p className="mb-2 text-[13px] font-semibold text-ink-3">{t.model}</p>
              <Row>
                {(ownMaker === null ? makerEntry?.models ?? [] : []).map((name) => (
                  <Chip
                    key={name}
                    small
                    on={model === name && ownModel === null}
                    onClick={() => {
                      changed();
                      setOwnModel(null);
                      setModel((cur) => (cur === name ? null : name));
                    }}
                  >
                    {name}
                  </Chip>
                ))}
                <TypeChip
                  small
                  label={t.other}
                  on={ownModel !== null}
                  onClick={() => {
                    changed();
                    setModel(null);
                    setOwnModel(ownModel === null ? "" : null);
                  }}
                />
              </Row>
              {ownModel !== null && (
                <OwnInput value={ownModel} placeholder={t.typeModel} onChange={(v) => { changed(); setOwnModel(v); }} />
              )}
            </div>
          )}
        </Section>

        {showBrand && (
          <Section title={t.brand}>
            <Row>
              {brands.map((b) => (
                <Chip
                  key={b}
                  small
                  on={brand === b && ownBrand === null}
                  onClick={() => {
                    changed();
                    setOwnBrand(null);
                    setBrand((cur) => (cur === b ? null : b));
                  }}
                >
                  {b}
                </Chip>
              ))}
              <TypeChip
                small
                label={t.other}
                on={ownBrand !== null}
                onClick={() => {
                  changed();
                  setBrand(null);
                  setOwnBrand(ownBrand === null ? "" : null);
                }}
              />
            </Row>
            {ownBrand !== null && (
              <OwnInput value={ownBrand} placeholder={t.typeBrand} onChange={(v) => { changed(); setOwnBrand(v); }} />
            )}
          </Section>
        )}

        <Section title={t.lines} hint={t.linesHint}>
          <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-raised">
            {[...shownLines, ...hiddenTicked].map((l) => {
              const on = ticked.includes(l.id);
              const full = !on && ticked.length >= MAX_LINES;
              return (
                <li key={l.id}>
                  <button
                    onClick={() => toggleLine(l.id)}
                    disabled={full}
                    aria-pressed={on}
                    className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
                      full ? "opacity-40" : "active:bg-sunken"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        on ? "border-ink bg-ink text-paper" : "border-line-strong"
                      }`}
                    >
                      {on && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className={on ? "font-semibold" : ""}>{l.text[lang](ctx)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            onClick={() => setAllLines((v) => !v)}
            className="mt-2 flex items-center gap-1.5 px-1 py-1.5 text-sm font-semibold text-ink-2"
          >
            <ChevronDown size={16} className={`transition-transform ${allLines ? "rotate-180" : ""}`} />
            {allLines ? t.less : t.more(LINES.length - LINES_SHOWN)}
          </button>
        </Section>

        <section>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="review-text" className="font-bold">
              {t.box}
            </label>
            {hasText && (
              <button onClick={startAgain} className="flex items-center gap-1 text-sm text-ink-3">
                <RotateCcw size={13} /> {t.clear}
              </button>
            )}
          </div>
          <textarea
            id="review-text"
            ref={boxRef}
            value={text}
            onChange={(e) => {
              setEdited(e.target.value);
              setCopied(false);
            }}
            rows={hasText ? 5 : 2}
            placeholder="…"
            className="mt-2 w-full resize-none rounded-[14px] border border-line-strong bg-raised px-4 py-3 text-[16px] leading-relaxed focus:border-ink focus:outline-none"
          />
          <p className="mt-1 flex items-center gap-1.5 text-[13px] text-ink-3">
            <Pencil size={12} /> {t.boxHint}
          </p>
        </section>

        <p className="flex gap-2.5 text-sm text-ink-3">
          <Mic size={17} className="mt-0.5 shrink-0" />
          {t.tip}
        </p>

        <a
          href={whatsappLink("Hello Rahul Motors, I had a problem with a part I bought:")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-semibold text-ink-2 underline underline-offset-4"
        >
          <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
          {t.problem}
        </a>
      </div>

      {/* One button, always in reach: it copies the review and opens Google. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-xl px-4 pt-3 pb-[max(14px,env(safe-area-inset-bottom))]">
          {hasText && (
            <button
              onClick={() => boxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
              className="mb-2 flex w-full items-center gap-2 text-left text-[13px] text-ink-3"
            >
              <span className="line-clamp-1 min-w-0 flex-1">“{text.trim()}”</span>
              <Pencil size={13} className="shrink-0" />
            </button>
          )}
          <a
            href={SHOP.reviewLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={copyNow}
            className="press flex items-center gap-3 rounded-[14px] bg-brass py-3 pl-3 pr-4 text-[16px] font-bold text-on-brass active:opacity-90"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
              <GoogleG className="h-5 w-5" />
            </span>
            <span className="flex-1 text-center leading-tight">{hasText ? t.go : t.goStars}</span>
            <span className="w-9 shrink-0" aria-hidden />
          </a>
          <p className={`mt-2 text-center text-[13px] ${copied ? "font-semibold text-ink" : "text-ink-3"}`} aria-live="polite">
            {copied ? t.copied : hasText ? t.goHint : t.goHintStars}
          </p>
        </div>
      </div>
    </>
  );
}

function partWords(p: Picks, parts: ReviewPart[]): string[] {
  return [
    ...p.picked.map((s) => lowerFirst(parts.find((x) => x.slug === s)?.label ?? s)),
    ...(p.ownPart?.trim() ? [p.ownPart.trim()] : []),
  ];
}

/// "Fuel pump" → "fuel pump", but "ABS sensor" stays as it is.
function lowerFirst(v: string) {
  return v.length > 1 && v[1] === v[1].toLowerCase() ? v[0].toLowerCase() + v.slice(1) : v;
}

/// What the lines can mention, in the customer's own words. Lines show it
/// while they choose, so "Got the right ___ for my ___" already reads with
/// their part and car.
function makeCtx(p: Picks, parts: ReviewPart[]): Ctx {
  const words = partWords(p, parts);
  return {
    part: words.length === 1 ? words[0] : null,
    car: carName((p.ownMaker ?? p.maker)?.trim() || null, (p.ownModel ?? p.model)?.trim() || null),
    brand: (p.ownBrand ?? p.brand)?.trim() || null,
  };
}

/// "Maruti Suzuki" + "Swift" → "Maruti Swift"; "Honda" + "City" → "Honda City".
function carName(maker: string | null, model: string | null): string | null {
  if (!model) return maker;
  if (!maker) return model;
  const short = maker.split(/\s+/)[0];
  return model.toLowerCase().startsWith(short.toLowerCase()) ? model : `${short} ${model}`;
}

function article(w: string) {
  return `${/^[aeiou]/i.test(w) ? "an" : "a"} ${w}`;
}

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-bold">{title}</h2>
      {hint && <p className="text-[13px] text-ink-3">{hint}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

/// One line of chips that scrolls sideways, so a long list of cars doesn't
/// push the page down.
function Row({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {children}
    </div>
  );
}

function Chip({ on, small, onClick, children }: { on: boolean; small?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`shrink-0 rounded-[12px] border font-semibold transition-colors ${small ? "px-3 py-1.5 text-sm" : "px-3 py-2 text-[15px]"} ${
        on ? "border-ink bg-ink text-paper" : "border-line-strong bg-raised text-ink active:bg-sunken"
      }`}
    >
      {children}
    </button>
  );
}

function TypeChip({ label, on, small, onClick }: { label: string; on: boolean; small?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`flex shrink-0 items-center gap-1.5 rounded-[12px] border border-dashed font-semibold ${small ? "px-3 py-1.5 text-sm" : "px-3 py-2 text-[15px]"} ${
        on ? "border-ink bg-ink text-paper" : "border-line-strong text-ink-2"
      }`}
    >
      <Pencil size={13} /> {label}
    </button>
  );
}

function OwnInput({ value, placeholder, onChange }: { value: string; placeholder: string; onChange: (v: string) => void }) {
  return (
    <input
      autoFocus
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={40}
      className="mt-2 w-full rounded-[12px] border border-line-strong bg-raised px-3.5 py-2.5 text-[16px] focus:border-ink focus:outline-none"
    />
  );
}

/// Google's "G" in its four colours.
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
