// app/components/ArticleFigures.tsx
// 記事内で使う図解パーツ（CSSとインラインSVGのみ。文字はすべて初期HTMLに含まれる）
import { Fragment, type ReactNode } from "react";

// 日本語を文節で折り返す（未対応ブラウザでは通常の折り返し）
const PHRASE = "[word-break:auto-phrase] [overflow-wrap:anywhere] text-balance";

// ─── アイコン ─────────────────────────────────────────────────────────────────

const ICONS = {
  video: "M3 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM16 10l5-3v10l-5-3",
  face: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 10v1M15 10v1M9 15c1.7 1.3 4.3 1.3 6 0",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6",
  users: "M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4.5a4 4 0 0 1 0 7M18 15.500c2.500.700 4 2.500 4 5.500",
  avatar: "M5 11a7 7 0 0 1 14 0v4a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5zM5 9 4 3l5 2M19 9l1-6-5 2M9 12v1M15 12v1M10 16h4",
  ai: "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  building: "M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M15 9h3a1 1 0 0 1 1 1v11M3 21h18M8 7h4M8 11h4M8 15h4",
  cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.500 4.300 4.300 0 0 1 17.500 18z",
  screen: "M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 20h8M12 16v4",
  eye: "M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.700 5.700l12.600 12.600",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18",
  image: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8.500 10a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM3 17l5-5 4 4 3-3 6 5",
  yen: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.500 7.500 12 12l3.500-4.500M12 12v5M9 12.500h6M9 15h6",
  layers: "M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  signal: "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM8 16a5.500 5.500 0 0 1 0-8M16 8a5.500 5.500 0 0 1 0 8M5 19a10 10 0 0 1 0-14M19 5a10 10 0 0 1 0 14",
  shop: "M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6",
  file: "M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5M9 13h6M9 17h6",
  shield: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4",
  scale: "M12 3v18M7 21h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z",
  copy: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9.500a4 4 0 1 0 0 5",
  lock: "M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V8a4 4 0 0 1 8 0v3",
  contract: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 8h6M9 12h6M9 17c1-1.500 2-1.500 3 0s2 1.500 3 0",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "w-5 h-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

function IconCircle({ name }: { name: IconName }) {
  return (
    <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-violet-100 text-violet-700">
      <Icon name={name} />
    </span>
  );
}

// ─── 判定ラベル ───────────────────────────────────────────────────────────────

export type Tone = "none" | "need" | "case";

const TONE: Record<Tone, { box: string; mark: string }> = {
  none: { box: "bg-gray-100 text-gray-700 border-gray-200", mark: "－" },
  need: { box: "bg-violet-100 text-violet-900 border-violet-300", mark: "！" },
  case: { box: "bg-amber-50 text-amber-900 border-amber-300", mark: "？" },
};

export function StatusLabel({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-start gap-1.5 rounded-lg border px-2.5 py-1 font-bold leading-snug ${TONE[tone].box}`}>
      <span aria-hidden="true" className="shrink-0">{TONE[tone].mark}</span>
      <span>{children}</span>
    </span>
  );
}

// ─── 図の外枠 ─────────────────────────────────────────────────────────────────

export function Figure({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <figure className="my-10 md:my-12 rounded-2xl border border-violet-100 bg-violet-50/50 p-4 md:p-6">
      <figcaption className={`font-bold text-gray-900 mb-4 text-center ${PHRASE}`}>{title}</figcaption>
      {children}
      {note && <p className="mt-4 text-sm text-gray-600 leading-relaxed">{note}</p>}
    </figure>
  );
}

// ─── 結論ボックス ─────────────────────────────────────────────────────────────

export function KeyPoint({ label = "結論", children }: { label?: string; children: ReactNode }) {
  return (
    <div className="my-10 md:my-12 rounded-2xl border-2 border-violet-300 bg-white p-4 md:p-6">
      <p className="inline-block rounded-full bg-violet-700 px-3 py-0.5 text-sm font-bold text-white mb-3">{label}</p>
      <div className="text-gray-800 font-medium leading-relaxed">{children}</div>
    </div>
  );
}

// ─── アイコン・判定ラベル付きの表 ─────────────────────────────────────────────

export function FigureTable({
  head,
  rows,
  note,
}: {
  head: [string, string];
  rows: { icon: IconName; label: string; href?: string; value: string; tone?: Tone }[];
  note?: string;
}) {
  const cell = "border border-gray-200 px-3 py-3 align-middle leading-relaxed";
  return (
    <div className="my-10 md:my-12 overflow-x-auto">
      <table className="w-full text-sm md:text-base border-collapse">
        <thead>
          <tr className="bg-violet-50">
            <th scope="col" className="border border-gray-200 px-3 py-2 text-left font-bold text-gray-800">{head[0]}</th>
            <th scope="col" className="border border-gray-200 px-3 py-2 text-left font-bold text-gray-800">{head[1]}</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row" className={`${cell} text-left font-medium text-gray-800`}>
                <span className="flex items-center gap-2 md:gap-3">
                  <span className="text-violet-600"><Icon name={r.icon} /></span>
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                      {r.label}
                    </a>
                  ) : (
                    <span>{r.label}</span>
                  )}
                </span>
              </th>
              <td className={cell}>
                {r.tone ? <StatusLabel tone={r.tone}>{r.value}</StatusLabel> : r.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="mt-3 text-xs md:text-sm text-gray-500 leading-relaxed">{note}</p>}
    </div>
  );
}

// ─── カードの並び ─────────────────────────────────────────────────────────────

const COLS = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 md:grid-cols-3",
} as const;

export function CardGrid({
  cols = 2,
  items,
}: {
  cols?: keyof typeof COLS;
  items: { icon: IconName; title: string; tag?: string; body?: ReactNode }[];
}) {
  return (
    <ul className={`grid grid-cols-1 gap-3 ${COLS[cols]}`}>
      {items.map((it) => (
        <li key={it.title} className={`flex gap-3 rounded-xl border border-gray-200 bg-white p-4 ${it.body ? "items-start" : "items-center"}`}>
          <IconCircle name={it.icon} />
          <div className="min-w-0">
            <p className="font-bold text-gray-900 leading-snug [word-break:auto-phrase]">
              {it.title}
              {it.tag && (
                <span className="ml-2 inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-700 align-middle">
                  {it.tag}
                </span>
              )}
            </p>
            {it.body && <div className="mt-1 text-sm text-gray-700 leading-relaxed">{it.body}</div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function DownArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-3 text-violet-400">
      <svg viewBox="0 0 24 14" className="w-8 h-5" fill="currentColor"><path d="M2 0h20L12 14z" /></svg>
    </div>
  );
}

// ─── 横並びの流れ（スマホでも横並び） ─────────────────────────────────────────

export function FlowRow({
  title,
  steps,
  result,
}: {
  title?: string;
  steps: { icon: IconName; label: string }[];
  result?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 md:p-4">
      {title && <p className="font-bold text-gray-900 mb-3">{title}</p>}
      <ol className="flex items-stretch">
        {steps.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 && (
              <li aria-hidden="true" className="flex shrink-0 items-center px-1 md:px-2 text-violet-400">
                <svg viewBox="0 0 10 16" className="w-2 h-3 md:w-3 md:h-4" fill="currentColor"><path d="M0 0v16l10-8z" /></svg>
              </li>
            )}
            <li className={`flex flex-1 basis-0 min-w-0 flex-col items-center gap-1.5 rounded-lg bg-violet-50 px-1 py-3 text-center text-[13px] md:text-sm font-medium text-gray-800 leading-snug ${PHRASE}`}>
              <span className="text-violet-700"><Icon name={s.icon} className="w-6 h-6" /></span>
              {s.label}
            </li>
          </Fragment>
        ))}
      </ol>
      {result && <div className="mt-3 text-sm">{result}</div>}
    </div>
  );
}

// ─── 手順（スマホは縦、PCは横） ───────────────────────────────────────────────

export function Steps({ items }: { items: { title: string; body?: string }[] }) {
  return (
    <ol className="flex flex-col gap-3 md:flex-row">
      {items.map((s, i) => (
        <li key={s.title} className="flex md:flex-1 items-start gap-3 md:flex-col md:items-center md:text-center rounded-xl border border-gray-200 bg-white p-4">
          <span aria-hidden="true" className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-violet-700 text-white font-bold">
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className={`font-bold text-gray-900 leading-snug ${PHRASE}`}>{s.title}</p>
            {s.body && <p className={`mt-1 text-sm text-gray-700 leading-relaxed ${PHRASE}`}>{s.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

// ─── 判定図（質問ごとに2択） ──────────────────────────────────────────────────

export function DecisionSteps({
  items,
}: {
  items: { question: string; answers: { condition: string; result: string; tone?: Tone }[] }[];
}) {
  return (
    <ol className="space-y-3">
      {items.map((it, i) => (
        <li key={it.question} className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="mb-3 font-bold text-gray-900 leading-snug">
            <span className="mr-2 inline-block rounded-full bg-violet-100 px-2.5 py-0.5 text-sm text-violet-900">ステップ{i + 1}</span>
            {it.question}
          </p>
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {it.answers.map((a) => (
              <li key={a.condition} className="rounded-lg bg-gray-50 p-3">
                <p className="mb-1.5 font-bold text-gray-800">{a.condition}</p>
                {a.tone ? (
                  <StatusLabel tone={a.tone}>{a.result}</StatusLabel>
                ) : (
                  <p className="text-gray-700 leading-relaxed">{a.result}</p>
                )}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

// ─── FAQの回答 ────────────────────────────────────────────────────────────────

export function Answer({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span aria-hidden="true" className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 text-gray-900 text-sm font-bold">
        A
      </span>
      <p className="text-gray-700 leading-relaxed">{children}</p>
    </div>
  );
}
