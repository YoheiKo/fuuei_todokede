// app/components/ConsultButtons.tsx
// 記事内に置く相談ボタン。ページ下部のお問い合わせフォーム（#contact）とLINE（#zoom）へ移動する。

type ConsultButtonsProps = {
  lead?: string;
};

export default function ConsultButtons({
  lead = "届出が必要かどうか迷ったら、行政書士にご相談ください（全国対応・無料相談）。",
}: ConsultButtonsProps) {
  return (
    <div className="my-12 md:my-14 rounded-xl border border-violet-200 bg-violet-50 p-4 md:p-6 text-center">
      <p className="text-sm md:text-base font-bold text-gray-800 mb-4 leading-relaxed">{lead}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="#contact"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-violet-600 bg-white px-6 py-3 text-base font-bold text-violet-700 transition hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
        >
          フォームで相談する
        </a>
        <a
          href="#zoom"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#06c755] px-6 py-3 text-base font-bold text-white shadow-sm transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06c755]"
        >
          LINEで相談する
        </a>
      </div>
    </div>
  );
}
