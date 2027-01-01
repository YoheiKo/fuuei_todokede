// app/blog/myfans-ai-content-fuei.tsx
import type { ReactNode } from "react";
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import RelatedArticles from "../components/RelatedArticles";
import ConsultButtons from "../components/ConsultButtons";
import { Answer, CardGrid, Figure, FigureTable, FlowRow, KeyPoint, StatusLabel, Steps } from "../components/ArticleFigures";
import Image from "next/image";
import Link from "next/link";

export const meta: PostMeta = {
  slug: "myfans-ai-content-fuei",
  title: "myfans（マイファンズ）でAI生成画像・動画を販売する場合、風営法の届出は必要？行政書士が解説",
  description:
    "myfans（マイファンズ）でAI生成画像・動画を販売する場合、風営法の届出は必要？AIコンテンツガイドライン、利用規約の届出条件、コンテンツ別の届出要否と必要な手続きを行政書士が解説します。",
  keywords: [
    "myfans 風営法",
    "myfans 届出",
    "myfans AI画像 販売",
    "マイファンズ 届出 必要",
    "myfans AI生成 規約",
    "myfans 映像送信型性風俗特殊営業",
    "myfans AIモデル 法律",
    "myfans 届出していない",
    "myfans 本人確認",
    "myfans 届出確認書",
    "myfans AI 静止画像 届出",
    "myfans クリエイター登録 届出確認書 提出",
    "myfans Fanvue 違い",
  ],
  ogImage: "/myfans_ai.png",
  hideLegalReferences: true,
  robots: "index, follow",
  publishedTime: "2026-12-30T00:00:00+09:00",
  modifiedTime: "2026-12-30T00:00:00+09:00",
  isPublished: true,
  cat: "届出手続き",
  date: "2026-12-30",
  faqs: [
    {
      question: "myfansでAI生成画像を販売することは違法ですか？",
      answer:
        "AI生成画像の販売自体は直ちに違法ではありません。風営法、刑法、著作権法等とmyfansの利用規約への適合性を確認する必要があります。",
    },
    {
      question: "完全にAIで生成された人物でも風営法の届出は必要ですか？",
      answer:
        "完全AI生成コンテンツの取扱いについて、統一的な公的判断基準が確認できていない部分があります。コンテンツの内容や提供方法を踏まえ、個別に検討する必要があります。",
    },
    {
      question: "myfans自体が届出を行っていれば、個人の届出は不要ですか？",
      answer:
        "運営会社の届出によってクリエイター自身の届出義務が免除されるわけではありません。myfansも成人向けコンテンツを中心に取り扱うクリエイターに原則として自身の届出を求めています。",
    },
    {
      question: "AIイラストやアニメーションの販売にも届出は必要ですか？",
      answer:
        "非実写表現は実写映像とは異なる法的評価がなされる余地があります。ただし、具体的な内容や営業実態に応じた判断が必要で、myfansの利用規約も別途確認する必要があります。",
    },
    {
      question: "myfansのクリエイター登録には風営法の届出が必須ですか？",
      answer:
        "利用規約第2条第5項には、主催者登録時の届出に関する表明保証が定められています。法令上の届出対象とならない事業の登録条件については運営会社に確認することが望ましいでしょう。",
    },
    {
      question: "OnlyFansやFanvueで既に届出を行っている場合、myfansでも手続きが必要ですか？",
      answer:
        "既存の届出によって新たなプラットフォームでの営業まで当然に対象となるわけではありません。営業内容やURL等に応じ、新規届出又は変更届出等の要否を確認する必要があります。",
    },
    {
      question: "myfansで本人確認や投稿審査を通過していれば問題ありませんか？",
      answer:
        "本人確認や投稿審査はmyfans独自の手続きです。審査を通過しても、法令上必要な届出やコンテンツ自体の適法性の確認が不要になるわけではありません。",
    },
    {
      question: "myfansでAI生成の静止画像だけを販売する場合も届出は必要ですか？",
      answer:
        "静止画像だけであることを理由に、風営法上の届出が不要になるわけではありません。警察庁の解釈運用基準では、映像送信型性風俗特殊営業の対象となる映像には静止映像も含まれるとされています。ただし、完全AI生成画像については、画像の具体的な表現、営業目的及び営業実態を踏まえた個別判断が必要です。myfansの利用規約上の登録条件も別途確認してください。",
    },
    {
      question: "myfansのクリエイター登録時に届出確認書の提出は必要ですか？",
      answer:
        "myfansの利用規約第2条第5項には届出済みであることの表明保証が定められていますが、公開されているクリエイター登録の案内からは、登録時に全クリエイターが届出確認書を提出する必要があるかまでは確認できません。また、同規約第12条第4項に基づき、一定の場合には運営会社から届出書等の資料提出を求められる可能性があります。登録手続きで必要となる具体的な書類は、運営会社に確認することが望ましいでしょう。",
    },
  ],
};

const URL_TERMS = "https://myfans.jp/terms/ja";
const URL_AI_GUIDE = "https://support.myfans.jp/hc/ja/articles/17628506069263";
const URL_NOTIFY = "https://support.myfans.jp/hc/ja/articles/10140597174287";
const URL_POLICY = "https://support.myfans.jp/hc/ja/articles/15403464605583";
const URL_REGISTER = "https://support.myfans.jp/hc/ja/articles/4406276357519";
const URL_POST = "https://support.myfans.jp/hc/ja/articles/4628694424335";
const URL_TRADE = "https://myfans.jp/trade";
const URL_LAW = "https://laws.e-gov.go.jp/law/323AC0000000122";
const URL_RULE = "https://laws.e-gov.go.jp/law/360M50400000001";
const URL_NPA = "https://www.npa.go.jp/laws/notification/seian/hoan/hoantsutatu2/R080701kaisiyaku.pdf";
const URL_MPD = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/todokede.html";
const URL_PENAL = "https://laws.e-gov.go.jp/law/140AC0000000045";
const URL_BUNKA = "https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html";

// FAQ番号 → 参照リンク
const FAQ_REFS: Record<number, { href: string; label: string }[]> = {
  5: [
    { href: URL_TERMS, label: "myfans利用規約（第2条第5項）" },
  ],
  8: [
    { href: URL_LAW, label: "風営法第2条第8項" },
    { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7の2）" },
  ],
  9: [
    { href: URL_TERMS, label: "myfans利用規約（第2条第5項、第12条第4項）" },
    { href: URL_REGISTER, label: "myfans公式ガイド・クリエイター登録について" },
  ],
};

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 break-words">
      {children}
    </a>
  );
}

function Refs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <p className="text-sm text-gray-500 leading-relaxed mb-4">
      参照：
      {items.map((it, i) => (
        <span key={it.href + it.label}>
          {i > 0 && "、"}
          <Ext href={it.href}>{it.label}</Ext>
        </span>
      ))}
    </p>
  );
}

const H2 = "text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2";
const H3 = "text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3";
const P = "text-gray-700 leading-relaxed mb-4";

export default function Content() {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12 text-[15px] md:text-[16px]">
      <Breadcrumb items={[{ label: "実務コラム", href: "/blog" }, { label: meta.title }]} />

      <header className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs md:text-sm bg-violet-100 text-violet-700 font-bold px-2 py-0.5 rounded-full">
            {meta.cat}
          </span>
          <time className="text-xs md:text-sm text-gray-400">{meta.date}</time>
        </div>
        <h1 className="text-[22px] md:text-[32px] font-bold text-gray-900 leading-snug">
          {meta.title}
        </h1>
        <p className="text-gray-600 mt-3 leading-relaxed">{meta.description}</p>
      </header>

      {/* Eyecatch */}
      <div className="relative w-full md:w-4/5 mx-auto aspect-video rounded-2xl overflow-hidden mb-10">
        <Image
          src={meta.ogImage!}
          alt={meta.title}
          fill
          sizes="(max-width: 768px) 100vw, 692px"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* 冒頭の結論・導入文 */}
      <p className={P}>
        myfans（マイファンズ）は、一定の条件のもとでAI生成画像や動画の投稿を認めているファンクラブ型のプラットフォームです。ただし、myfansの利用規約第1条第5号では主催者の定義に映像送信型性風俗特殊営業の届出を含め、第2条第5項では主催者としての登録申込みに際し、届出済みであることを表明保証する旨を定めています。
      </p>
      <Refs
        items={[
          { href: URL_TERMS, label: "myfans利用規約（第1条第5号、第2条第5項）" },
          { href: URL_AI_GUIDE, label: "myfans AIコンテンツガイドライン" },
        ]}
      />

      <KeyPoint>完全AI生成の成人向けコンテンツであっても、風営法上の届出要否とmyfans独自の登録条件を区別して確認する必要があります。</KeyPoint>
      <p className={P}>
        行政書士の実務上の視点からは、①営業について風営法上の届出が必要か、②myfansの契約上の登録条件を満たしているか、③販売するコンテンツ自体が刑法や著作権法等に照らして適法か、という3つの観点を分けて検討することが重要です。いずれか一つを満たしても、他の条件まで満たしたことにはなりません。
      </p>
      <p className={P}>
        本記事では、myfansの公式規約、風営法及び警察庁の解釈運用基準を踏まえ、法的・実務的な注意点を行政書士の視点から解説します。
      </p>

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>myfansにおけるAI生成コンテンツの投稿ルール</li>
          <li>myfansの利用規約に定められた風営法の届出条件</li>
          <li>AI生成画像・動画の種類別の届出要否</li>
          <li>プラットフォーム運営会社とクリエイターの届出義務の違い</li>
          <li>事業開始前に確認すべき法的リスクと手続き</li>
          <li>AI生成の静止画像のみを販売する場合や、登録時の届出確認書の提出に関する注意点</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">myfansでAI生成コンテンツを販売する場合、届出は必要？</a></li>
          <li><a href="#sec2" className="hover:underline">myfansのAIコンテンツガイドラインとは</a></li>
          <li><a href="#sec3" className="hover:underline">myfansの利用規約では風営法の届出がどのように規定されている？</a></li>
          <li><a href="#sec4" className="hover:underline">AI生成コンテンツの種類別に見る風営法の届出要否</a></li>
          <li><a href="#sec5" className="hover:underline">myfansで事業を行う場合のその他の法的注意点</a></li>
          <li><a href="#sec6" className="hover:underline">myfansでのコンテンツ販売に必要な届出手続き</a></li>
          <li>
            <a href="#sec7" className="hover:underline">myfansのAI生成コンテンツと風営法に関するよくある質問</a>
            <ul className="mt-1.5 space-y-1 text-sm">
              {meta.faqs!.map((f, i) => (
                <li key={f.question}>
                  <a href={`#q${i + 1}`} className="hover:underline">Q{i + 1}. {f.question}</a>
                </li>
              ))}
            </ul>
          </li>
          <li><a href="#sec8" className="hover:underline">まとめ</a></li>
        </ol>
      </nav>

      {/* sec1 */}
      <section id="sec1" className="mb-12 scroll-mt-24">
        <h2 className={H2}>1. myfansでAI生成コンテンツを販売する場合、届出は必要？</h2>

        <h3 className={H3}>1-1. AI生成コンテンツの投稿が認められていることと届出要否は別問題</h3>
        <p className={P}>
          風営法（風俗営業等の規制及び業務の適正化等に関する法律）第2条第8項では、専ら性的好奇心をそそる目的で、性的な行為を表す場面や衣服を脱いだ人の姿態の映像を、電気通信設備を用いて顧客に伝達する営業（放送又は有線放送に該当するものを除く）を、映像送信型性風俗特殊営業と規定しています。
        </p>
        <p className={P}>
          国内でこれを営む場合は同法第31条の7に基づく届出が必要です。警察庁の解釈運用基準では静止映像も対象に含みます。AI生成コンテンツの販売については次のように整理できます。
        </p>
        <FigureTable
          head={["コンテンツの種類", "風営法上の届出要否の考え方"]}
          rows={[
            { icon: "image", label: "非性的なAI生成画像・動画", value: "通常は規制対象とならない", tone: "none" },
            { icon: "ai", label: "実写風の完全AI生成成人向け画像・動画", value: "個別判断が必要", tone: "case" },
            { icon: "avatar", label: "成人向けAIイラスト・アニメーション", value: "表現の内容に応じて個別判断", tone: "case" },
            { icon: "face", label: "実在人物の成人向け映像をAI加工したもの", value: "法令上の要件を満たす場合は原則必要", tone: "need" },
            { icon: "layers", label: "実写とAI生成コンテンツの併用", value: "営業の目的・実態に基づき判断", tone: "case" },
          ]}
        />
        <p className={P}>
          上記は公表資料に基づく実務上の整理で、警察庁の類型別公式基準ではありません。届出対象外でもmyfansの登録条件は別途確認が必要です。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項、第31条の7" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-not-required", title: "映像送信型性風俗特殊営業の届出が不要なケースはある？" },
          ]}
        />

        <h3 className={H3}>1-2. myfans自体が届出を行っていても、個人の届出は必要？</h3>
        <p className={P}>
          myfansの公式ガイドは、運営側が映像送信型性風俗特殊営業の届出を行っていることを公表し、成人向けコンテンツを中心に取り扱うクリエイターにも原則として自身で届出を行うよう案内しています。
        </p>
        <p className={P}>
          運営会社の届出によって、個々のクリエイターの届出義務が当然に免除されるわけではありません。
        </p>
        <Refs
          items={[
            { href: URL_NOTIFY, label: "myfans公式ガイド・映像送信型性風俗特殊営業について" },
          ]}
        />
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className={H2}>2. myfansのAIコンテンツガイドラインとは</h2>

        <h3 className={H3}>2-1. myfansの運営会社とサービス概要</h3>
        <p className={P}>
          myfansは株式会社Riseが運営し、有料プランや単品販売等でコンテンツを提供できるサービスです。2026年11月13日更新の日本語版AIコンテンツガイドラインでは、生成AIの利用を条件付きで認めています。
        </p>
        <Refs
          items={[
            { href: URL_TRADE, label: "myfans特定商取引法に基づく表記" },
            { href: URL_POST, label: "投稿と有料公開の設定の方法" },
          ]}
        />

        <h3 className={H3}>2-2. AIコンテンツガイドラインの対象となる生成・加工方法</h3>
        <FigureTable
          head={["生成・加工方法", "AIコンテンツガイドラインの適用"]}
          rows={[
            { icon: "ai", label: "画像・動画・音声生成AIによる制作", value: "対象", tone: "need" },
            { icon: "face", label: "AIによる顔・身体・音声の合成や置き換え", value: "対象", tone: "need" },
            { icon: "layers", label: "実写の大幅な追加・削除・改変", value: "対象", tone: "need" },
            { icon: "image", label: "一般的な肌補正・明るさ・色味の調整", value: "対象外", tone: "none" },
            { icon: "image", label: "被写体を変えない背景のぼかし等", value: "対象外", tone: "none" },
          ]}
        />
        <p className={P}>
          通常の画像補正と大幅なAI加工を区別しています。ただし、同ガイドラインの対象外でも通常の利用規約や法令は適用されます。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          AI生成コンテンツの投稿と、リアルタイムの映像加工を伴うライブ配信では、規約や風営法上の検討事項が異なる場合があります。
          <Link href="/blog/ai-face-swap-avatar-live-streaming-fuei" className="text-violet-700 hover:underline">
            AI顔交換・アバターによるライブ配信と風営法の届出
          </Link>
          もご参照ください。
        </p>

        <h3 className={H3}>2-3. 禁止されているAI生成コンテンツ</h3>
        <p className={P}>
          myfansでは、主に以下の内容を含むAI生成コンテンツが禁止されています。
        </p>
        <Figure title="myfansで禁止されているAI生成コンテンツ">
          <CardGrid
            items={[
              { icon: "ban", title: "未成年者、または未成年者と受け取られる人物の描写" },
              { icon: "ban", title: "本人の許諾を得ていない実在人物の利用" },
              { icon: "ban", title: "実在人物が行っていない行為を本人が行ったように見せるもの" },
              { icon: "ban", title: "第三者へのなりすましや誤認を招く虚偽の内容" },
              { icon: "ban", title: "著作権、商標権等を侵害するもの" },
              { icon: "ban", title: "品質が著しく低いものや類似コンテンツの大量投稿" },
            ]}
          />
        </Figure>
        <p className={P}>
          制限は有料・無料の双方に適用されます。架空の人物であることや、本人の同意を得ていることだけで、あらゆる生成・加工が認められるわけではありません。
        </p>

        <h3 className={H3}>2-4. ガイドライン違反時の対応</h3>
        <p className={P}>
          違反した場合、コンテンツの削除、売上の保留・没収、投稿機能の制限、アカウント停止等の措置が取られる可能性があります。法令遵守に加え、独自の審査基準や規約の改定にも注意が必要です。
        </p>
        <Refs
          items={[
            { href: URL_AI_GUIDE, label: "myfans AIコンテンツガイドライン" },
          ]}
        />
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className={H2}>3. myfansの利用規約では風営法の届出がどのように規定されている？</h2>

        <h3 className={H3}>3-1. 利用規約第1条第5号における主催者の定義</h3>
        <p className={P}>
          myfansの利用規約では、ファンクラブサイトを運営するクリエイターを「主催者」と位置付けています。第1条第5号の主催者の定義には、映像送信型性風俗特殊営業の届出を行っていることが含まれています。
        </p>
        <p className={P}>
          届出に関する契約上の条件が設けられている点が特徴です。
        </p>
        <Refs
          items={[
            { href: URL_TERMS, label: "myfans利用規約（第1条第5号）" },
          ]}
        />

        <h3 className={H3}>3-2. 第2条第5項における届出に関する表明保証</h3>
        <p className={P}>
          利用規約第2条第5項では、主催者として会員登録を申し込む者は、映像送信型性風俗特殊営業の届出を済ませていることについて表明保証する旨が定められています。
        </p>
        <p className={P}>
          表明保証とは、一定の事実が真実であることを契約の相手方に対して表明し、保証するものです。実際には届出を行っていないにもかかわらず、届出済みであることを前提として登録すれば、利用規約との整合性が問題となり得ます。
        </p>
        <Refs
          items={[
            { href: URL_TERMS, label: "myfans利用規約（第2条第5項）" },
          ]}
        />

        <h3 className={H3}>3-3. 公式ヘルプにおける個人の届出に関する案内</h3>
        <p className={P}>
          公式ヘルプでも、成人向けコンテンツを中心に取り扱うクリエイター自身による届出が原則必要である旨を案内しています。
        </p>
        <Refs
          items={[
            { href: URL_NOTIFY, label: "myfans公式ガイド・映像送信型性風俗特殊営業について" },
          ]}
        />

        <h3 className={H3}>3-4. 法律上の届出義務と利用規約上の登録条件の違い</h3>
        <p className={P}>
          重要なのは、myfansの利用規約によって風営法上の規制対象そのものが拡大するわけではないことです。
        </p>
        <p className={P}>
          届出に関する法令上の判断、myfansの契約上の条件、コンテンツ自体の適法性という3つの判断軸を分けて整理すると、以下のようになります。なお、myfansによる個別の投稿審査も、契約上の条件の一環として確認が必要です。
        </p>
        <FigureTable
          head={["確認事項", "判断の基準"]}
          rows={[
            { icon: "shield", label: "風営法上の届出義務", value: "法令及び営業の実態" },
            { icon: "contract", label: "myfansの登録条件", value: "利用規約第1条第5号・第2条第5項及び運営会社の取扱い" },
            { icon: "scale", label: "コンテンツ自体の適法性", value: "刑法、著作権法その他の関係法令、肖像権・プライバシー等" },
            { icon: "screen", label: "個別コンテンツの投稿可否（myfans独自の審査）", value: "コンテンツガイドライン及び審査基準" },
          ]}
        />
        <p className={P}>
          非性的なコンテンツや完全AI生成コンテンツは、営業内容に基づき法令上の届出要否を判断します。届出対象外と考えられる事業の主催者登録については、myfansに確認することが望ましいでしょう。
        </p>
        <p className={P}>
          公開資料からは、すべてのクリエイターに登録時の届出確認書の提出を求めているかまでは確認できませんでした。書類提出の有無と規約上の表明保証は別問題です。
        </p>
        <p className={P}>
          一方、利用規約第12条第4項では、禁止コンテンツに該当する疑いがあると運営会社が判断した場合や第三者からの通報があった場合に、主催者に対して映像送信型性風俗特殊営業届出書等の証明資料の提出を求めることができる旨が定められています。これは登録時の一律の書類提出義務とは異なる規定です。
        </p>
        <Figure title="利用規約で届出が関わる場面">
          <CardGrid
            items={[
              { icon: "contract", title: "主催者として登録を申し込むとき", body: "届出済みであることを表明保証する（第2条第5項）" },
              { icon: "file", title: "禁止コンテンツの疑いや通報があったとき", body: "届出書等の証明資料の提出を求められることがある（第12条第4項）" },
            ]}
          />
        </Figure>
        <Refs
          items={[
            { href: URL_TERMS, label: "myfans利用規約（第12条第4項）" },
            { href: URL_REGISTER, label: "myfans公式ガイド・クリエイター登録について" },
          ]}
        />
        <p className={P}>
          したがって、登録時に届出関係書類の提出を求められなかったとしても、それだけで法令上又は規約上の届出に関する条件を満たしているとは判断できません。事業開始前に、営業実態に応じた届出要否と登録条件をそれぞれ確認することが重要です。
        </p>
        <Refs
          items={[
            { href: URL_TERMS, label: "myfans利用規約（第1条第5号、第2条第5項）" },
            { href: URL_NOTIFY, label: "映像送信型性風俗特殊営業について" },
            { href: URL_REGISTER, label: "クリエイター登録について" },
          ]}
        />
        <p className="text-gray-700 leading-relaxed mt-6 mb-4">
          海外プラットフォームのFanvueについては、
          <Link href="/blog/fanvue-ai-model-fuei" className="text-violet-700 hover:underline">
            FanvueでAIモデルを運営する場合、風営法の届出は必要？
          </Link>
          で公式規約と届出実務を解説しています。
        </p>
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className={H2}>4. AI生成コンテンツの種類別に見る風営法の届出要否</h2>

        <Figure title="成人向けコンテンツの作られ方と、届出の考え方" note="いずれも技術の名称だけでは決まらず、映像の内容や営業の実態に応じて判断します。">
          <div className="space-y-3">
            <FlowRow
              title="実写風の完全AI生成"
              steps={[
                { icon: "ai", label: "AIが架空の人物を生成" },
                { icon: "image", label: "実写風の画像・動画" },
                { icon: "shop", label: "myfansで販売" },
              ]}
              result={<StatusLabel tone="case">個別判断（必要に応じて管轄警察署へ確認）</StatusLabel>}
            />
            <FlowRow
              title="AIイラスト・アニメーション"
              steps={[
                { icon: "ai", label: "AIがキャラクターを生成" },
                { icon: "avatar", label: "非実写の画像・動画" },
                { icon: "shop", label: "myfansで販売" },
              ]}
              result={<StatusLabel tone="case">表現の内容に応じて個別判断</StatusLabel>}
            />
            <FlowRow
              title="実在人物の画像・動画をAI加工"
              steps={[
                { icon: "video", label: "実在人物の画像・動画" },
                { icon: "face", label: "AIが顔などを加工" },
                { icon: "shop", label: "myfansで販売" },
              ]}
              result={<StatusLabel tone="need">法令上の要件を満たす場合は原則必要</StatusLabel>}
            />
          </div>
        </Figure>

        <h3 className={H3}>4-1. 実写風の完全AI生成画像・動画を販売する場合</h3>
        <p className={P}>
          風営法第2条第8項には、AI生成映像を一律に規制対象から除外する規定はありません。一方、完全AI生成の架空の人物を描写した映像が同条項の映像に該当するかについて、AI生成コンテンツに特化した統一的な公的判断基準は、今回確認した公表資料からは確認できませんでした。
        </p>
        <p className={P}>
          写実的な完全AI生成コンテンツについては、映像の内容、表現方法、営業目的等を整理し、必要に応じて管轄警察署へ確認することが望ましいでしょう。
        </p>

        <h3 className={H3}>4-2. AIイラスト・アニメーションを販売する場合</h3>
        <p className={P}>
          非実写のイラストやアニメーションは、実在人物の撮影映像とは異なる法的評価がなされる余地があります。ただし、AIイラストであれば一律に届出が不要であるとは断定できません。
        </p>
        <p className={P}>
          風営法上の届出義務が生じない場合であっても、myfansの利用規約や刑法、著作権法等の規制は別途確認する必要があります。
        </p>

        <h3 className={H3}>4-3. 実在人物の画像・動画をAIで加工する場合</h3>
        <p className={P}>
          実在人物の成人向け画像・動画をAIで加工した場合も、加工後の映像の内容、営業目的・実態が風営法上の要件を満たせば、原則として届出が必要と考えられます。
        </p>
        <p className={P}>
          AI加工自体は届出義務を免除する理由ではありません。また、元の素材に関する出演者の同意や著作権上の利用許諾等も確認する必要があります。
        </p>

        <h3 className={H3}>4-4. 一般向けコンテンツと成人向けコンテンツを併用する場合</h3>
        <p className={P}>
          警察庁の解釈運用基準では、規制対象となる映像を「専ら」提供しているかどうかは、営業者の意図及び営業の実態を踏まえて判断するとされています。
        </p>
        <p className={P}>
          一般向けの画像や日常的な投稿があっても、営業の実態が対象となる成人向け映像の提供を中心とする場合、届出が必要となる可能性があります。
        </p>

        <h3 className={H3}>4-5. 有料プラン・単品販売と営業実態の関係</h3>
        <p className={P}>
          myfansでは有料プランや単品販売があります。警察庁の解釈運用基準では、一部に別料金が設定されている等の事情も考慮されます。
        </p>
        <p className={P}>
          そのため、アカウント全体では一般向けコンテンツが多くても、成人向けの有料プランや単品販売について独立した検討が必要になる場合があります。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />
        <p className="text-gray-700 leading-relaxed mt-6 mb-4">
          AI生成コンテンツ全般の法令上の判断については、
          <Link href="/blog/ai-generated-content-fuei" className="text-violet-700 hover:underline">
            AI生成のアダルト画像・動画の販売に風営法の届出は必要？
          </Link>
          もご参照ください。
        </p>
      </section>

      <ConsultButtons lead="myfansでの営業が届出の対象になるか、必要書類や手続きの進め方について、行政書士がご相談を承ります。" />

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className={H2}>5. myfansで事業を行う場合のその他の法的注意点</h2>

        <Figure title="風営法の届出とは別に確認すること">
          <CardGrid
            items={[
              { icon: "scale", title: "刑法第175条", body: "AI生成物にも適用され得る" },
              { icon: "face", title: "肖像権・プライバシー・名誉", body: "実在人物の顔や身体、音声等の利用" },
              { icon: "copy", title: "著作権", body: "既存の画像やキャラクター等との関係" },
              { icon: "lock", title: "未成年者の保護・本人確認", body: "18歳以上の確認、出演者全員の同意" },
            ]}
          />
        </Figure>

        <h3 className={H3}>5-1. 刑法第175条によるわいせつ電磁的記録の規制</h3>
        <p className={P}>
          刑法第175条は通信によるわいせつな電磁的記録等の頒布も規制しています。AI生成物であることのみで適用が排除されるわけではなく、風営法上の届出とコンテンツ自体の適法性は別問題です。
        </p>
        <Refs
          items={[
            { href: URL_PENAL, label: "刑法第175条" },
          ]}
        />

        <h3 className={H3}>5-2. 実在人物の肖像権・プライバシー・同意</h3>
        <p className={P}>
          実在人物の顔や身体、音声等をAI生成コンテンツに利用すると、肖像権、プライバシー、名誉等の問題が生じる可能性があります。
        </p>
        <p className={P}>
          本人の同意を得ていない成人向けディープフェイクの作成・公開は重大な権利侵害につながるおそれがあり、myfansでも無断での人物利用やなりすまし等が禁止されています。
        </p>

        <h3 className={H3}>5-3. 生成AIと著作権の問題</h3>
        <p className={P}>
          AI生成物であっても、既存の画像やキャラクター等の著作権を侵害する可能性があります。文化庁の公表資料では、既存の著作物との類似性及び依拠性が、生成物の利用段階での著作権侵害の判断に関わる要素として整理されています。
        </p>
        <p className={P}>
          AIサービスの商用利用条件だけでなく、第三者の権利も確認する必要があります。
        </p>
        <Refs
          items={[
            { href: URL_BUNKA, label: "文化庁・AIと著作権について" },
          ]}
        />

        <h3 className={H3}>5-4. 未成年者の保護とクリエイターの本人確認</h3>
        <p className={P}>
          myfansのクリエイター登録ポリシーでは18歳以上であること、本人確認手続きの完了等が求められています。実在する複数の人物が出演するコンテンツでは、出演者全員の撮影、公開、配信・販売に関する同意も必要です。
        </p>
        <p className={P}>
          映像送信型性風俗特殊営業に該当する場合は、風営法第31条の8に基づく18歳未満の者の利用制限等も遵守する必要があります。
        </p>
        <Refs
          items={[
            { href: URL_POLICY, label: "myfansクリエイター登録ポリシー" },
            { href: URL_LAW, label: "風営法第31条の8" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "adult-site-law", title: "個人でアダルトサイトを運営する場合の法律" },
            { slug: "video-fuuei-penalty", title: "映像送信型性風俗特殊営業の無届営業と罰則" },
          ]}
        />
      </section>

      {/* sec6 */}
      <section id="sec6" className="mb-12 scroll-mt-24">
        <h2 className={H2}>6. myfansでのコンテンツ販売に必要な届出手続き</h2>

        <h3 className={H3}>6-1. 実際に届出を行うべき事業者</h3>
        <p className={P}>
          警察庁の解釈運用基準によると、届出義務を負うのは実質的に映像送信型性風俗特殊営業を営む者です。
        </p>
        <p className={P}>
          アカウントの名義だけでなく、コンテンツの提供内容を決定する者、収益の帰属、事業の管理体制等を考慮します。myfansの利用規約は主催者を個人と定義しているため、法人や運営代行会社が関与する事業では、利用条件と法令上の営業主体の双方を確認する必要があります。
        </p>

        <h3 className={H3}>6-2. 営業に使用するURLと設備設置者</h3>
        <p className={P}>
          届出書には映像の伝達に使用するURL等や、他者の自動公衆送信装置を利用する場合にはその設置者の情報等を記載します。
        </p>
        <p className={P}>
          myfansのファンクラブページのURLや運営会社の情報を整理し、具体的な記載事項を管轄警察署に確認しましょう。運営会社と法令上の自動公衆送信装置設置者が常に一致するとは限りません。
        </p>

        <h3 className={H3}>6-3. 必要書類と届出時期</h3>
        <p className={P}>
          警視庁が公表している主な必要書類は以下のとおりです。
        </p>
        <FigureTable
          head={["必要書類", "概要"]}
          rows={[
            { icon: "file", label: "営業開始届出書", value: "営業者・営業内容に関する情報" },
            { icon: "video", label: "営業の方法を記載した書類", value: "コンテンツの提供方法等" },
            { icon: "building", label: "事務所の使用権原に関する書類", value: "賃貸借契約書、使用承諾書等" },
            { icon: "user", label: "住民票", value: "本籍等の必要な記載があるもの" },
            { icon: "contract", label: "法人関係書類", value: "法人の場合の定款、登記事項証明書、役員全員の住民票等" },
          ]}
        />
        <p className={P}>
          届出が必要な場合には、風営法施行規則第58条第2項に基づき、営業開始予定日の10日前までに事務所所在地を管轄する警察署を通じ公安委員会に届け出ます。
        </p>
        <Figure title="届出から営業開始までの流れ">
          <Steps
            items={[
              { title: "必要書類を準備" },
              { title: "管轄警察署に提出", body: "営業開始予定日の10日前まで" },
              { title: "営業開始" },
              { title: "開始後も規制を遵守", body: "18歳未満の利用制限等" },
            ]}
          />
        </Figure>

        <h3 className={H3}>6-4. 既に別のプラットフォームで届出を行っている場合</h3>
        <p className={P}>
          警察庁の解釈運用基準では届出は営業ごとに行い、インターネットを利用する場合には通常、ホームページ単位とされています。
        </p>
        <p className={P}>
          OnlyFansやFanvueで届出を行っている場合も、新たにmyfansで営業する際には新規届出や変更届出等の要否を確認する必要があります。
        </p>

        <h3 className={H3}>6-5. 事業開始前の確認チェックリスト</h3>
        <ul className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 space-y-2 text-gray-700 leading-relaxed mb-4">
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>コンテンツの内容及び生成・加工方法</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>実在人物の素材利用の有無と同意状況</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>myfansの利用規約及びAIコンテンツガイドライン</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>事務所所在地、営業主体、プロフィールページのURL</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>有料プランや単品販売等の提供方法</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>既存の届出の有無と届出内容</span>
          </li>
        </ul>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
            { href: URL_RULE, label: "風営法施行規則第58条" },
            { href: URL_MPD, label: "警視庁・性風俗関連特殊営業の届出" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fantia-fuei", title: "Fantia・MyFans・OnlyFansで動画販売するなら届出は必要？" },
            { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出手順" },
            { slug: "fuei-police-jurisdiction", title: "届出先となる警察署の管轄" },
          ]}
        />
      </section>

      {/* sec7 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className={H2}>7. myfansのAI生成コンテンツと風営法に関するよくある質問</h2>

        <div className="space-y-4">
          {meta.faqs!.map((f, i) => (
            <div key={f.question} id={`q${i + 1}`} className="bg-white border border-gray-200 rounded-xl p-5 scroll-mt-24">
              <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
                Q{i + 1}. {f.question}
              </h3>
              <Answer>{f.answer}</Answer>
              {FAQ_REFS[i + 1] && (
                <div className="mt-3">
                  <Refs items={FAQ_REFS[i + 1]} />
                </div>
              )}
              {i + 1 === 9 && (
                <p className="mt-3 text-gray-700 leading-relaxed">
                  実際に番号や書類の提出を求められた場合は、
                  <Link href="/blog/myfans-fuei-notification-number" className="text-violet-700 hover:underline">
                    myfansの届出番号の確認方法と提出時の注意点
                  </Link>
                  をご覧ください。
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* sec8 */}
      <section id="sec8" className="mb-12 scroll-mt-24">
        <h2 className={H2}>8. まとめ</h2>

        <p className={P}>
          myfansでAI生成画像・動画を販売する場合には、風営法上の届出義務、myfansの利用規約、コンテンツ自体の適法性という3つの観点から確認する必要があります。
        </p>
        <p className={P}>
          事業開始前の実務上の確認は、次の順序で整理するとよいでしょう。
        </p>
        <ol className="list-decimal pl-5 space-y-3 text-gray-700 leading-relaxed mb-4">
          <li>法令上の届出要否：画像・動画の表現、AIによる生成・加工方法、営業目的、収益化の方法等を整理し、映像送信型性風俗特殊営業の要件に該当するかを検討します。判断が難しい場合には、管轄警察署への事前確認を検討します。</li>
          <li>myfansの契約上の条件：利用規約第1条第5号及び第2条第5項を確認し、法令上の届出対象とならないと考えられる事業についても、主催者登録の可否や必要書類をmyfansに確認します。</li>
          <li>コンテンツ自体の適法性：刑法第175条、著作権法、肖像権・プライバシー、未成年者保護等に関する確認を行い、それとは別にmyfansのAIコンテンツガイドラインや投稿審査基準にも適合するかを確認します。</li>
        </ol>
        <p className={P}>
          特に利用規約には主催者の届出に関する表明保証が定められているため、事業開始前の確認が重要です。AIによる生成や加工という技術的な特徴だけで届出要否を決めるのではなく、どのようなコンテンツを、誰が、どのような事業として提供するのかを整理した上で、法令とプラットフォーム規約の両面から判断する必要があります。
        </p>
        <p className={P}>
          <Link href="/" className="text-violet-700 hover:underline">なないろ風営届出サポート</Link>
          は、myfansの届出実績が豊富です。映像送信型性風俗特殊営業の届出要否のご相談や届出書類の作成等に、経験豊富な2名の行政書士が対応します。お気軽にご相談ください。
        </p>
      </section>

      {/* 参考資料・出典（長いため折りたたみ。内容は初期HTMLに含まれる） */}
      <section className="mb-12">
        <details className="border border-gray-200 rounded-xl p-4 md:p-5 mb-6">
          <summary className="cursor-pointer font-bold text-gray-900">参考資料・出典</summary>
          <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm leading-relaxed">
            <li><Ext href={URL_TERMS}>myfans公式利用規約</Ext></li>
            <li><Ext href={URL_AI_GUIDE}>myfans AIコンテンツガイドライン</Ext></li>
            <li><Ext href={URL_NOTIFY}>myfans 映像送信型性風俗特殊営業について</Ext></li>
            <li><Ext href={URL_POLICY}>myfans クリエイター登録ポリシー</Ext></li>
            <li><Ext href={URL_REGISTER}>myfans クリエイター登録について</Ext></li>
            <li><Ext href={URL_POST}>myfans 投稿と有料公開の設定の方法</Ext></li>
            <li><Ext href={URL_TRADE}>myfans 特定商取引法に基づく表記</Ext></li>
            <li><Ext href={URL_LAW}>風俗営業等の規制及び業務の適正化等に関する法律（e-Gov）</Ext></li>
            <li><Ext href={URL_RULE}>風営法施行規則（e-Gov）</Ext></li>
            <li><Ext href={URL_NPA}>警察庁・風営法等の解釈運用基準（2026年7月1日）</Ext></li>
            <li><Ext href={URL_MPD}>警視庁・性風俗関連特殊営業の届出</Ext></li>
            <li><Ext href={URL_PENAL}>刑法（e-Gov）</Ext></li>
            <li><Ext href={URL_BUNKA}>文化庁・AIと著作権について</Ext></li>
          </ul>
        </details>
      </section>

      <RelatedArticles
        articles={[
          { slug: "fuei-side-business", title: "映像送信型性風俗特殊営業の届出は副業でも必要？個人クリエイター向け解説" },
          { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
