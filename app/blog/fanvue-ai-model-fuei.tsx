// app/blog/fanvue-ai-model-fuei.tsx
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
  slug: "fanvue-ai-model-fuei",
  title: "Fanvue（ファンビュー）でAIモデルを運営する場合、風営法の届出は必要？行政書士が解説",
  description:
    "FanvueでAIモデルを運営する場合、風営法の届出は必要？AI生成画像・動画の販売、本人確認、複数アカウント、海外プラットフォーム利用時の届出実務を、公式規約と法令に基づき行政書士が解説します。",
  keywords: [
    "Fanvue 風営法",
    "Fanvue 届出",
    "Fanvue AIモデル 届出",
    "Fanvue 日本 法律",
    "Fanvue AI生成画像 販売",
    "Fanvue 本人確認",
    "Fanvue AI インフルエンサー",
    "Fanvue 成人向けコンテンツ 届出",
    "Fanvue 海外プラットフォーム 風営法",
    "Fanvue 複数アカウント 届出",
    "映像送信型性風俗特殊営業 AIモデル",
  ],
  ogImage: "/fanvue_ai.png",
  robots: "index, follow",
  publishedTime: "2026-12-28T00:00:00+09:00",
  modifiedTime: "2026-12-28T00:00:00+09:00",
  isPublished: true,
  cat: "届出手続き",
  date: "2026-12-28",
  faqs: [
    {
      question: "FanvueでAIモデルを運営することは日本では違法ですか？",
      answer:
        "AIモデルの運営自体が直ちに違法となるわけではありません。ただし、成人向けコンテンツの販売では、風営法上の届出要否や刑法、第三者の権利等の確認が必要です。",
    },
    {
      question: "完全にAIで生成した成人向け画像でも風営法の届出は必要ですか？",
      answer:
        "完全AI生成コンテンツについては、現行法令への該当性を個別に検討する必要があります。実在人物を撮影していないことのみを理由として、届出が不要になるとは限りません。",
    },
    {
      question: "動画ではなくAI生成画像だけを販売する場合も届出が必要ですか？",
      answer:
        "映像送信型性風俗特殊営業の規制対象となる映像には、静止映像も含まれます。そのため、画像のみを販売する場合であっても、コンテンツの内容や営業の実態によっては届出が問題となります。",
    },
    {
      question: "海外の顧客だけを対象に販売する場合も届出が必要ですか？",
      answer:
        "日本国内で営業を営んでいる場合、顧客が海外に所在することのみで届出が不要となるわけではありません。事業の運営実態や営業内容を踏まえて判断する必要があります。",
    },
    {
      question: "Fanvueで複数のAIモデルを運営する場合、アカウントごとに届出が必要ですか？",
      answer:
        "映像送信型性風俗特殊営業の届出は、原則として営業ごとに行います。複数アカウントが独立した営業に当たるかなどを踏まえ、必要な届出の単位を確認してください。",
    },
    {
      question: "OnlyFansなどで既に届出をしている場合、Fanvueでも別途手続きが必要ですか？",
      answer:
        "既存の届出によって新たなプラットフォームでの営業まで当然にカバーされるわけではありません。営業内容やURL等の変更、営業の追加に応じて、新規届出または変更届出等の要否を確認する必要があります。",
    },
    {
      question: "Fanvueで本人確認を済ませていれば、風営法上の届出は不要ですか？",
      answer:
        "Fanvueの本人確認と日本の風営法に基づく届出は異なる手続きです。本人確認の完了によって届出義務が免除されることはありません。",
    },
  ],
};

const URL_LAW = "https://laws.e-gov.go.jp/law/323AC0000000122";
const URL_RULE = "https://laws.e-gov.go.jp/law/360M50400000001";
const URL_NPA = "https://www.npa.go.jp/laws/notification/seian/hoan/hoantsutatu2/R080701kaisiyaku.pdf";
const URL_MPD = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/todokede.html";
const URL_PENAL = "https://laws.e-gov.go.jp/law/140AC0000000045";
const URL_FV_TERMS = "https://legal.fanvue.com/terms-conditions";
const URL_FV_GUIDE = "https://legal.fanvue.com/community-guidelines";
const URL_FV_ABOUT = "https://help.fanvue.com/en/articles/7860505-about-fanvue";
const URL_FV_AI = "https://help.fanvue.com/en/articles/9538738-ai-content-on-fanvue-what-s-allowed";
const URL_FV_LABEL = "https://help.fanvue.com/en/articles/17637130-ai-labels-and-disclosure";
const URL_FV_VERIFY = "https://help.fanvue.com/en/articles/9539091-verifying-your-ai-account-and-anyone-you-feature";
const URL_FV_LINKED = "https://help.fanvue.com/en/articles/15029991-linked-accounts-create-and-manage-multiple-creator-profiles";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 break-words">
      {children}
    </a>
  );
}

function Refs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <p className="text-sm text-gray-500 leading-relaxed mb-2">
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
      <KeyPoint>日本国内からFanvue（ファンビュー）を利用して成人向けコンテンツを継続的に販売する場合、営業の実態によっては、風営法に基づく映像送信型性風俗特殊営業の届出が必要となります。</KeyPoint>
      <p className={P}>
        AIで生成した画像や動画のみを販売する場合についても、AI生成であることのみを理由として、届出が不要になるとは限りません。
      </p>
      <p className="text-gray-700 leading-relaxed mb-8">
        AIインフルエンサーの運営が広がるなか、Fanvueの公式規約、風営法、警察庁の解釈運用基準に基づき、届出要否と実務上の注意点を解説します。
      </p>

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>FanvueにおけるAIモデルの運営とコンテンツ販売に関する公式ルール</li>
          <li>AI生成画像・動画の販売と映像送信型性風俗特殊営業の関係</li>
          <li>海外プラットフォームを利用する場合の届出義務</li>
          <li>複数のAIモデルを運営する場合の届出上の注意点</li>
          <li>事業開始前に確認しておきたい法的リスクと必要な手続き</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">FanvueでAIモデルを運営する場合、風営法の届出は必要？</a></li>
          <li><a href="#sec2" className="hover:underline">Fanvueとは？AI生成コンテンツに関する公式ルール</a></li>
          <li><a href="#sec3" className="hover:underline">AIモデルの運営形態別に見る風営法の届出要否</a></li>
          <li><a href="#sec4" className="hover:underline">海外プラットフォームを利用する場合の届出実務</a></li>
          <li><a href="#sec5" className="hover:underline">FanvueでAIモデルを運営する際のその他の法的注意点</a></li>
          <li><a href="#sec6" className="hover:underline">Fanvueで事業を開始する前の確認事項と届出手続き</a></li>
          <li><a href="#sec7" className="hover:underline">Fanvueと風営法に関するよくある質問</a></li>
          <li><a href="#sec8" className="hover:underline">まとめ</a></li>
        </ol>
      </nav>

      {/* sec1 */}
      <section id="sec1" className="mb-12 scroll-mt-24">
        <h2 className={H2}>1. FanvueでAIモデルを運営する場合、風営法の届出は必要？</h2>

        <h3 className={H3}>1-1. Fanvueの利用規約と日本の風営法は別の問題</h3>
        <p className={P}>
          Fanvueは一定の条件のもとでAI生成コンテンツの投稿を認めています。しかし、プラットフォームの利用規約を遵守することと、日本の法令上必要な手続きを履行することは別問題です。国内で成人向けコンテンツを販売する場合、運営形態ごとの届出要否の考え方は次のとおりです。
        </p>
        <FigureTable
          head={["運営形態", "風営法上の考え方"]}
          rows={[
            { icon: "image", label: "非性的なAIモデルの運営", value: "通常は映像送信型性風俗特殊営業に該当しにくい", tone: "none" },
            { icon: "ai", label: "成人向けの完全AI生成モデルの運営", value: "コンテンツの内容や法令上の該当性について個別判断が必要", tone: "case" },
            { icon: "face", label: "実在人物の成人向け映像をAI加工して販売", value: "営業の実態に応じて届出が必要となり得る", tone: "need" },
            { icon: "layers", label: "実写とAI生成コンテンツの併用", value: "営業目的やコンテンツの提供方法等に基づく判断が必要", tone: "case" },
          ]}
        />
        <p className={P}>
          この表は公表資料に基づく実務上の整理であり、警察庁がAIモデルの類型ごとに示した公式基準ではありません。
        </p>

        <h3 className={H3}>1-2. 映像送信型性風俗特殊営業とは</h3>
        <p className={P}>
          風営法（風俗営業等の規制及び業務の適正化等に関する法律）第2条第8項では、専ら顧客の性的好奇心をそそることを目的として、性的な行為を表す場面や衣服を脱いだ人の姿態の映像を、電気通信設備を用いて顧客に伝達する営業（放送又は有線放送に該当するものを除く）を、映像送信型性風俗特殊営業として規定しています。
        </p>
        <p className={P}>
          また、警察庁の解釈運用基準では、規制対象となる映像には動画だけでなく静止映像も含まれることが明示されています。
        </p>
        <p className={P}>
          したがって、画像のみの販売でも届出が不要とは限りません。ただし、完全AI生成の架空の人物を描写した映像への法令適用は慎重な検討が必要です。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法（e-Gov法令検索）" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />
        <RelatedArticles
          articles={[{ slug: "fuei-not-required", title: "映像送信型性風俗特殊営業の届出が不要なケースはある？" }]}
        />
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className={H2}>2. Fanvueとは？AI生成コンテンツに関する公式ルール</h2>

        <h3 className={H3}>2-1. Fanvueの運営会社とサービス概要</h3>
        <p className={P}>
          Fanvueはサブスクリプション型のクリエイタープラットフォームです。2026年12月2日更新の公式利用規約によると、運営会社は英国法人のShift Holdings Ltd（法人登録番号：12729677）です。
        </p>
        <p className={P}>
          月額等のサブスクリプション、個別コンテンツへの課金、有料メッセージ等が利用でき、AIクリエイターについても公式ガイドラインが整備されています。
        </p>
        <Refs
          items={[
            { href: URL_FV_TERMS, label: "Fanvue General Terms & Conditions" },
            { href: URL_FV_ABOUT, label: "About Fanvue" },
          ]}
        />

        <h3 className={H3}>2-2. Fanvueが認める3種類のAIクリエイター</h3>
        <p className={P}>Fanvueの公式ヘルプでは、AIを利用するアカウントを主に次の3種類に分類しています。</p>
        <FigureTable
          head={["種類", "概要"]}
          rows={[
            { icon: "ai", label: "Fully AI", value: "実在人物を描写しない、完全にAIで生成された架空のモデル" },
            { icon: "face", label: "AI persona based on a real person", value: "実在人物の外見等を利用し、AIによる加工を行ったモデル" },
            { icon: "user", label: "AI-enhanced creator", value: "実在するクリエイターが自身のコンテンツの一部にAIを利用する形態" },
          ]}
        />
        <p className={P}>類型によって本人確認や実在人物の同意の要件が異なり、いずれもFanvueの規約遵守が前提です。</p>

        <h3 className={H3}>2-3. 完全なAIモデルでも本人確認は必要</h3>
        <p className={P}>
          Fanvueでは、コンテンツに実在人物が登場しない場合であっても、アカウントを運営する本人のKYC（本人確認）が必要です。
        </p>
        <p className={P}>
          また、実在人物の顔や身体、音声等をAIコンテンツに使用する場合には、対象となる人物の本人確認や同意も求められます。
        </p>
        <p className={P}>架空のモデルと実際の運営者の区別は、届出主体の判断にも重要です。</p>
        <Refs
          items={[
            { href: URL_FV_AI, label: "Fanvue・AI content on Fanvue: what's allowed" },
            { href: URL_FV_VERIFY, label: "Fanvue・Verifying your AI account and anyone you feature" },
          ]}
        />

        <h3 className={H3}>2-4. AI生成コンテンツの表示義務と禁止事項</h3>
        <p className={P}>
          Fanvueのコミュニティガイドラインでは、AI生成コンテンツについて、AIの利用を明確に表示すること、他人へのなりすましや欺瞞的なコンテンツを禁止すること、未成年者に見える人物を描写しないことなどが定められています。
        </p>
        <p className={P}>
          2026年11月26日付の公式ヘルプでは、実写とAI生成コンテンツを併用する場合でも、アカウント単位のAIラベルが必要とされています。
        </p>
        <p className={P}>
          これらの規定に違反した場合、コンテンツの削除やアカウントの停止等の措置を受ける可能性があります。
        </p>
        <Refs
          items={[
            { href: URL_FV_GUIDE, label: "Fanvue Community Guidelines（Section D）" },
            { href: URL_FV_LABEL, label: "Fanvue・AI labels and disclosure" },
          ]}
        />
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className={H2}>3. AIモデルの運営形態別に見る風営法の届出要否</h2>

        <Figure title="成人向けコンテンツの作られ方と、届出の考え方" note="いずれも技術の名称だけでは決まらず、映像の内容や営業の実態に応じて判断します。">
          <div className="space-y-3">
            <FlowRow
              title="完全に架空のAI生成モデル"
              steps={[
                { icon: "ai", label: "AIが架空のモデルを生成" },
                { icon: "image", label: "画像・動画" },
                { icon: "shop", label: "Fanvueで販売" },
              ]}
              result={<StatusLabel tone="case">個別判断（必要に応じて管轄警察署へ確認）</StatusLabel>}
            />
            <FlowRow
              title="実在人物の映像をAI加工"
              steps={[
                { icon: "video", label: "実在人物の画像・動画" },
                { icon: "face", label: "AIが顔や外見を加工" },
                { icon: "shop", label: "Fanvueで販売" },
              ]}
              result={<StatusLabel tone="need">営業の実態に応じて届出が必要となり得る</StatusLabel>}
            />
          </div>
        </Figure>

        <h3 className={H3}>3-1. 完全に架空のAI生成モデルを運営する場合</h3>
        <p className={P}>
          風営法第2条第8項は、規制対象となる映像を、その映像が表す内容に着目して定めています。AI生成技術による映像を一律に除外する規定はありません。実在人物を撮影していないという事情のみで、届出不要と判断することには慎重であるべきです。
        </p>
        <p className={P}>
          もっとも、完全AI生成の架空の人物の映像が同条項の規定する映像に該当するかについて、AI生成コンテンツに特化した統一的な公的解釈は、執筆時点で確認した公表資料からは確認できませんでした。
        </p>
        <p className={P}>
          コンテンツの表現、提供方法、課金方式、営業目的等を整理し、必要に応じて管轄警察署に確認することが望ましいでしょう。
        </p>

        <h3 className={H3}>3-2. 実在人物の画像や動画をAIで加工する場合</h3>
        <p className={P}>
          実在人物の成人向け映像について、AIによる顔や外見の加工を行った場合でも、提供する映像の内容が法令上の要件に該当し、営業の目的・実態が規制対象となる場合は、届出が必要と考えられます。
        </p>
        <p className={P}>
          AI加工自体は届出義務を免除する理由にはなりません。また、元の素材に関する著作権や本人の同意等についても確認が必要です。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          AI生成コンテンツの投稿と、リアルタイムの映像加工を伴うライブ配信では、規約や風営法上の検討事項が異なる場合があります。
          <Link href="/blog/ai-face-swap-avatar-live-streaming-fuei" className="text-violet-700 hover:underline">
            AI顔交換・アバターによるライブ配信と風営法の届出
          </Link>
          もご参照ください。
        </p>

        <h3 className={H3}>3-3. AI生成画像と実写コンテンツを併用する場合</h3>
        <p className={P}>
          実写とAI生成コンテンツを併用する場合、AI生成部分だけでなく営業の実態を踏まえて判断する必要があります。警察庁の解釈運用基準では、規制対象となる映像を「専ら」提供しているかどうかは、営業者の意図及び営業の実態を考慮して判断するとされています。一般的な画像や動画を併せて投稿していても、それだけで規制対象外となるわけではありません。
        </p>

        <h3 className={H3}>3-4. 無料公開と有料販売を組み合わせる場合</h3>
        <p className={P}>
          Fanvueでは公開プロフィール等に一般向けの制限が設けられています。しかし、公開部分に成人向けコンテンツがなくても、有料会員向けの映像によっては届出が問題となります。
        </p>
        <p className={P}>
          警察庁の解釈運用基準では、ホームページの一部について別料金を設定しているなどの事情も考慮されます。無料部分だけでなく、課金によって提供する映像や営業の実態も確認する必要があります。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
            { href: URL_FV_GUIDE, label: "Fanvue Community Guidelines（Section F）" },
          ]}
        />
        <p className="text-gray-700 leading-relaxed mt-6 mb-4">
          AI生成画像・動画全般の風営法上の判断については、
          <Link href="/blog/ai-generated-content-fuei" className="text-violet-700 hover:underline">
            AI生成のアダルト画像・動画の販売に風営法の届出は必要？
          </Link>
          もご参照ください。
        </p>
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className={H2}>4. 海外プラットフォームを利用する場合の届出実務</h2>

        <h3 className={H3}>4-1. Fanvueが海外のサービスであっても日本の風営法は適用されるのか</h3>
        <p className={P}>
          警察庁の解釈運用基準第18の4では、届出対象は日本国内で営業を営む者であり、映像を保存する自動公衆送信装置の所在地は問わないとされています。
        </p>
        <p className={P}>
          したがって、日本国内の自宅や事務所からFanvueで画像や動画を販売する場合には、海外サービスであっても風営法への該当性を検討する必要があります。顧客が海外に居住することや外貨で収益を受け取ることのみで、届出が不要になるとも限りません。
        </p>
        <Figure title="海外サービスを使う場合の考え方" note="サーバーの所在地、顧客の居住地、受け取る通貨だけで届出が不要になるとは限りません。">
          <div className="space-y-3">
            <FlowRow
              steps={[
                { icon: "building", label: "日本国内の自宅や事務所" },
                { icon: "globe", label: "海外サービスのFanvue" },
                { icon: "users", label: "国内外の顧客" },
              ]}
              result={<StatusLabel tone="case">国内で営業していれば、風営法への該当性を検討</StatusLabel>}
            />
          </div>
        </Figure>

        <h3 className={H3}>4-2. 届出を行うのはFanvueか、それともクリエイターか</h3>
        <p className={P}>
          警察庁の解釈運用基準では、実質的に映像送信型性風俗特殊営業を営む者が届出義務を負い、単なるホームページ開設サービスや料金回収代行を行う者は一般的には届出主体に該当しないとされています。
        </p>
        <p className={P}>
          Fanvueを利用する場合には、アカウント管理者、コンテンツの提供内容を決定する者、収益の帰属等を確認することが重要です。個人、法人、運営代行会社の関与形態によって営業主体が異なる可能性があります。
        </p>
        <Figure title="営業主体を確認するポイント">
          <CardGrid
            cols={3}
            items={[
              { icon: "user", title: "アカウント管理者" },
              { icon: "video", title: "コンテンツの提供内容を決定する者" },
              { icon: "yen", title: "収益の帰属" },
            ]}
          />
        </Figure>
        <RelatedArticles
          articles={[{ slug: "fantia-fuei", title: "Fantia・MyFans・OnlyFansで動画販売するなら届出は必要？" }]}
        />

        <h3 className={H3}>4-3. 届出書に記載するURLと自動公衆送信装置設置者</h3>
        <p className={P}>
          風営法第31条の7に基づく届出では、営業に使用するURL等の情報や、自動公衆送信装置設置者に関する情報が必要です。
        </p>
        <p className={P}>
          Fanvueの場合、クリエイターのプロフィールページや運営会社の情報を確認します。ただし、プラットフォーム運営会社と設備設置者が異なる可能性もあり、Shift Holdings Ltdをそのまま届出書に記載できるとは限りません。契約関係や設備の利用形態を踏まえ、管轄警察署に確認することが重要です。
        </p>

        <h3 className={H3}>4-4. 複数のAIモデルやアカウントを運営する場合</h3>
        <p className={P}>
          Fanvueでは一定の条件を満たすクリエイターが複数のアカウントを管理できる仕組みがあります。一方、警察庁の解釈運用基準では、届出は営業ごとに、通常はホームページ単位で行うとされています。
        </p>
        <p className={P}>
          同じ事業者が複数のAIモデルを運営する場合、一つの届出ですべてのアカウントを取り扱えるとは限りません。アカウントの独立性、URL、営業内容等に基づき届出単位や追加手続きの要否を確認する必要があります。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          登録条件はプラットフォームによって異なり、myfansでは利用規約に届出に関する表明保証が定められています。既に別のプラットフォームで届出を行っている場合の考え方も含め、
          <Link href="/blog/myfans-ai-content-fuei" className="text-violet-700 hover:underline">
            myfansでAI生成画像・動画を販売する場合、風営法の届出は必要？
          </Link>
          で解説しています。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
            { href: URL_FV_LINKED, label: "Fanvue・Linked Accounts" },
            { href: URL_LAW, label: "風営法第31条の7" },
          ]}
        />
      </section>

      <ConsultButtons lead="Fanvueでの営業が届出の対象になるか、届出の単位や必要書類について、行政書士がご相談を承ります。" />

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className={H2}>5. FanvueでAIモデルを運営する際のその他の法的注意点</h2>

        <Figure title="風営法の届出とは別に確認すること">
          <CardGrid
            items={[
              { icon: "scale", title: "刑法第175条", body: "AI生成や海外の規約で当然に除外されるわけではない" },
              { icon: "copy", title: "著作権・肖像権・プライバシー", body: "既存の画像や、実在人物と酷似するモデル" },
              { icon: "face", title: "顔交換・ディープフェイク", body: "実在人物の本人確認と同意" },
              { icon: "lock", title: "年齢制限・AI表示", body: "18歳未満の利用制限、AIラベルの表示" },
            ]}
          />
        </Figure>

        <h3 className={H3}>5-1. 刑法第175条によるわいせつ電磁的記録の規制</h3>
        <p className={P}>
          刑法第175条は、わいせつ物の頒布等や、通信によるわいせつな電磁的記録等の頒布を規制しています。
        </p>
        <p className={P}>
          AI生成コンテンツであることや、海外の利用規約で認められていることによって、日本の刑法の適用が当然に排除されるわけではありません。風営法上の届出とコンテンツ自体の適法性は、別々に検討する必要があります。
        </p>
        <Refs items={[{ href: URL_PENAL, label: "刑法第175条（e-Gov法令検索）" }]} />

        <h3 className={H3}>5-2. 著作権・肖像権・プライバシーへの配慮</h3>
        <p className={P}>
          AI生成コンテンツであっても、既存の画像・動画等の利用によって第三者の著作権を侵害する可能性があります。実在人物と酷似するモデルの使用では、肖像権、プライバシー、名誉等の問題も生じ得ます。AIサービスの商用利用条件だけでなく、第三者の権利も確認する必要があります。
        </p>

        <h3 className={H3}>5-3. 顔交換やディープフェイクに関するリスク</h3>
        <p className={P}>
          Fanvueでは、実在人物の本人確認・同意が求められ、他人へのなりすましや欺瞞的なコンテンツも禁止されています。本人の同意を得ていない性的な画像・動画の作成・公開は重大な権利侵害につながるおそれがあり、慎重な対応が必要です。
        </p>

        <h3 className={H3}>5-4. 年齢制限とAI生成コンテンツの表示義務</h3>
        <p className={P}>
          映像送信型性風俗特殊営業では、風営法第31条の8に基づく18歳未満の者に対する利用制限等を遵守する必要があります。
        </p>
        <p className={P}>
          Fanvue独自の年齢確認制度やAI表示制度が存在する場合でも、日本の法令上求められる対応を満たしているかは、別途確認が必要です。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の8" },
            { href: URL_FV_GUIDE, label: "Fanvue Community Guidelines" },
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
        <h2 className={H2}>6. Fanvueで事業を開始する前の確認事項と届出手続き</h2>

        <h3 className={H3}>6-1. 事業開始前の確認チェックリスト</h3>
        <p className={P}>事業開始前に、以下の事項を整理しておくとよいでしょう。</p>
        <ul className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 space-y-2 text-gray-700 leading-relaxed mb-4">
          {[
            "販売予定の画像・動画の内容",
            "完全AI生成か、実在人物の素材を使用するか",
            "コンテンツの収益化方法と課金方式",
            "アカウントの数及び各プロフィールページのURL",
            "実質的な営業主体となる個人または法人",
            "事務所の所在地と使用権原",
            "Fanvueの最新の利用規約への適合状況",
            "年齢制限や第三者の権利保護に関する対応",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h3 className={H3}>6-2. 映像送信型性風俗特殊営業の届出に必要な書類</h3>
        <p className={P}>警視庁が公表している主な必要書類は、以下のとおりです。</p>
        <FigureTable
          head={["必要書類", "概要"]}
          rows={[
            { icon: "file", label: "営業開始届出書", value: "営業者及び営業に関する情報" },
            { icon: "video", label: "営業の方法を記載した書類", value: "コンテンツの提供方法等" },
            { icon: "building", label: "事務所の使用権原を証明する書類", value: "賃貸借契約書、使用承諾書等" },
            { icon: "user", label: "住民票", value: "本籍等の必要な記載があるもの" },
            { icon: "contract", label: "法人関係書類", value: "法人の場合の登記事項証明書、定款、役員全員の住民票等" },
          ]}
        />
        <p className={P}>営業形態や管轄警察署によって追加資料が求められる場合があります。</p>

        <h3 className={H3}>6-3. 届出先と届出時期</h3>
        <p className={P}>
          届出が必要な場合には、事務所の所在地を管轄する公安委員会に対し、管轄警察署を通じて届出を行います。
        </p>
        <p className={P}>
          風営法施行規則第58条第2項では、営業開始予定日の10日前までに営業開始届出書を提出することが定められています。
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
        <p className={P}>
          AIモデルを利用する事業では従来の実写販売とは異なる確認事項も生じ得るため、事業計画の段階から手続きを検討することが望ましいでしょう。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第58条" },
            { href: URL_MPD, label: "警視庁・性風俗関連特殊営業の届出" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出手順" },
            { slug: "fuei-police-jurisdiction", title: "届出先となる警察署の管轄" },
          ]}
        />
      </section>

      {/* sec7 よくある質問 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className={H2}>7. Fanvueと風営法に関するよくある質問</h2>
        <div className="space-y-4">
          {meta.faqs!.map((f, i) => (
            <div key={f.question} className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
                Q{i + 1}. {f.question}
              </h3>
              <Answer>{f.answer}</Answer>
            </div>
          ))}
        </div>
      </section>

      {/* sec8 まとめ */}
      <section id="sec8" className="mb-12 scroll-mt-24">
        <h2 className={H2}>8. まとめ</h2>
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Fanvueで成人向けコンテンツを販売する場合は、AIの利用の有無にかかわらず、風営法上の該当性を検討する必要があります。完全AI生成や複数アカウントの運営では、事業の具体的な内容に基づく慎重な判断が求められます。
          </p>
          <p className="text-gray-700 leading-relaxed">
            <Link href="/" className="text-violet-700 hover:underline">なないろ風営届出サポート</Link>
            では、届出要否のご相談や映像送信型性風俗特殊営業の届出書類作成等に、経験豊富な2名の行政書士が対応します。お気軽にご相談ください。
          </p>
        </div>
      </section>

      {/* 情報確認日・注意書き */}
      <section className="mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 md:p-5 text-sm text-gray-600 leading-relaxed space-y-2">
          <p>情報確認日：2026年12月27日</p>
          <p>
            本記事は上記の公表資料に基づく一般的な情報であり、個別の営業について警察署への照会を行った結果を示すものではありません。法令・規約の改定や営業の実態に応じ、届出要否その他の取扱いが異なる場合があります。
          </p>
        </div>
      </section>

      <RelatedArticles
        articles={[
          { slug: "fuei-overseas-server", title: "海外サーバーのアダルトサイトでも届出は必要？風営法の適用範囲を行政書士が解説" },
          { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
