// app/blog/ai-face-swap-avatar-live-streaming-fuei.tsx
import type { ReactNode } from "react";
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import RelatedArticles from "../components/RelatedArticles";
import ConsultButtons from "../components/ConsultButtons";
import { CardGrid, DownArrow, Figure, FigureTable, FlowRow, KeyPoint, StatusLabel, Steps } from "../components/ArticleFigures";
import Image from "next/image";
import Link from "next/link";

export const meta: PostMeta = {
  slug: "ai-face-swap-avatar-live-streaming-fuei",
  title: "AI顔交換・アバターによるライブ配信に風営法の届出は必要？行政書士が解説",
  description:
    "AI顔交換・アバターによる成人向けライブ配信に風営法の届出は必要？実写加工・完全AI生成・VTuberの違い、AI配信システム提供会社や配信事務所の届出義務、海外サービスの規約を行政書士が解説します。",
  keywords: [
    "AI 顔交換 ライブ配信 風営法",
    "AIライブ配信 届出",
    "アバター配信 風営法",
    "AI顔変換 ライブ配信 法律",
    "フェイススワップ 風営法",
    "VTuber 成人向け配信 届出",
    "ディープフェイク ライブ配信 違法",
    "AI配信システム 届出",
    "AIライブ配信 SaaS 届出",
    "ライブ配信事務所 風営法",
    "Chaturbate AI 規約",
    "Stripchat AI顔交換",
  ],
  ogImage: "/ai_face_swap.png",
  hideLegalReferences: true,
  robots: "index, follow",
  publishedTime: "2026-12-31T00:00:00+09:00",
  modifiedTime: "2026-12-31T00:00:00+09:00",
  isPublished: true,
  cat: "プラットフォーム・個人",
  date: "2026-12-31",
  faqs: [
    {
      question: "AIで顔を変えてライブ配信すれば風営法の届出は不要ですか？",
      answer:
        "いいえ。実写を使用したAI顔交換配信も、風営法第2条第8項の要件を満たせば原則として届出が必要です。",
    },
    {
      question: "VTuberによる成人向けライブ配信にも届出は必要ですか？",
      answer:
        "映像の内容、実写の有無、営業目的等により個別判断が必要です。VTuberであることのみで対象外とはなりません。",
    },
    {
      question: "完全AI生成の人物によるライブ配信にも届出は必要ですか？",
      answer:
        "完全AI生成に特化した公的判断基準は確認できていません。写実的な成人向け配信では特に個別確認を推奨します。",
    },
    {
      question: "無料ライブ配信で投げ銭を受け取る場合にも届出は必要ですか？",
      answer:
        "無料であっても、投げ銭や有料サービスへの誘導、映像の内容等を含む営業実態によって判断します。",
    },
    {
      question: "AI顔交換システムを提供する会社にも届出は必要ですか？",
      answer:
        "技術提供だけなら直ちに届出義務を負うわけではありません。会社自体が規制対象の営業を営む場合は別です。",
    },
    {
      question: "ライブ配信事務所が届出をしていれば、配信者個人の届出は不要ですか？",
      answer:
        "当然に免除されるわけではありません。事務所と配信者の営業主体性、各々の営業内容を確認します。",
    },
    {
      question: "海外のライブ配信プラットフォームを利用しても届出は必要ですか？",
      answer:
        "国内で営業する場合、海外サービスやサーバーの利用だけでは届出義務を免れません。",
    },
    {
      question: "既に届出を行っている配信者がAI顔交換を導入する場合、変更届出は必要ですか？",
      answer:
        "AI加工の導入だけで直ちに変更届出が必要とは限りません。URL等の法定届出事項や営業主体・営業単位の変更、既存届出との整合性を整理し、変更・新規届出等の要否を管轄警察署に確認しましょう。",
    },
  ],
};

const URL_LAW = "https://laws.e-gov.go.jp/law/323AC0000000122";
const URL_RULE = "https://laws.e-gov.go.jp/law/360M50400000001";
const URL_NPA = "https://www.npa.go.jp/laws/notification/seian/hoan/hoantsutatu2/R080701kaisiyaku.pdf";
const URL_MPD = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/todokede.html";
const URL_CHATURBATE = "https://chaturbate.com/terms/appendix-c/";
const URL_FANVUE = "https://legal.fanvue.com/community-guidelines";
const URL_MYFANS = "https://support.myfans.jp/hc/ja/articles/17628506069263";
const URL_SHUGIIN = "https://www.shugiin.go.jp/internet/itdb_shitsumon.nsf/html/shitsumon/b217084.htm";
const URL_PRIVACY = "https://laws.e-gov.go.jp/law/415AC0000000057";
const URL_PENAL = "https://laws.e-gov.go.jp/law/140AC0000000045";
const URL_BUNKA = "https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html";
const URL_AV = "https://laws.e-gov.go.jp/law/504AC1000000078";
const URL_GENDER = "https://www.gender.go.jp/policy/no_violence/avjk/houritsu.html";

// FAQ番号 → 参照リンク
const FAQ_REFS: Record<number, { href: string; label: string }[]> = {
  8: [
    { href: URL_LAW, label: "風営法第31条の7第2項" },
    { href: URL_RULE, label: "風営法施行規則第59条" },
    { href: URL_NPA, label: "警察庁・解釈運用基準（第18の4）" },
  ],
};

// FAQ番号 → 関連記事
const FAQ_RELATED: Record<number, { slug: string; title: string }> = {
  7: { slug: "fuei-overseas-server", title: "海外サーバーのアダルトサイトでも届出は必要？" },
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
        AI顔交換（フェイススワップ）やバーチャルアバターを使った成人向けライブ配信では、映像送信型性風俗特殊営業の届出が必要なのでしょうか。
      </p>
      <KeyPoint>
        AIで配信者の外見を変えても、風営法の要件を満たす営業であれば、原則として届出が必要です。
      </KeyPoint>
      <p className={P}>
        本記事では、風営法と警察庁の解釈運用基準を踏まえ、配信形態ごとの届出要否、AIシステム提供会社や配信事務所の届出義務を解説します。
      </p>

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>AI顔交換・アバター配信の類型別の届出要否</li>
          <li>AIシステム提供会社・配信事務所の営業主体としての評価</li>
          <li>海外プラットフォームのAI利用規約</li>
          <li>事業開始前の法的注意点・届出手続き</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">AI顔交換・アバターによるライブ配信に風営法の届出は必要？</a></li>
          <li><a href="#sec2" className="hover:underline">風営法はAIを利用したライブ配信をどのように規制するのか</a></li>
          <li><a href="#sec3" className="hover:underline">配信形態別に見る風営法の届出要否</a></li>
          <li><a href="#sec4" className="hover:underline">AIライブ配信システムの提供会社や配信事務所にも届出は必要？</a></li>
          <li><a href="#sec5" className="hover:underline">ライブ配信プラットフォームにおけるAI利用規約</a></li>
          <li><a href="#sec6" className="hover:underline">AIライブ配信事業を始める前に確認すべき法律と手続き</a></li>
          <li>
            <a href="#sec7" className="hover:underline">AI顔交換・アバター配信と風営法に関するよくある質問</a>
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
        <h2 className={H2}>1. AI顔交換・アバターによるライブ配信に風営法の届出は必要？</h2>

        <h3 className={H3}>1-1. AIライブ配信の形態別・届出要否一覧</h3>
        <p className={P}>
          日本国内でライブ配信事業を営む場合の届出要否は、映像の内容、営業目的及び営業実態によって判断します。
        </p>
        <FigureTable
          head={["配信形態", "風営法上の届出要否の考え方"]}
          rows={[
            { icon: "screen", label: "一般向けの非性的なライブ配信", value: "通常は対象外", tone: "none" },
            { icon: "video", label: "実写の成人向けライブ配信", value: "法令上の要件を満たす場合は必要", tone: "need" },
            { icon: "face", label: "実在する配信者の顔をAIで変換する配信", value: "法令上の要件を満たす場合は原則必要", tone: "need" },
            { icon: "layers", label: "実写映像とAI生成映像を組み合わせた配信", value: "映像の内容・加工の程度に応じて個別判断", tone: "case" },
            { icon: "avatar", label: "人間が操作する2D・3Dアバター配信", value: "表現内容及び営業実態に応じて個別判断", tone: "case" },
            { icon: "ai", label: "完全AI生成の写実的な人物による自動配信", value: "個別判断・管轄警察署への事前確認を推奨", tone: "case" },
          ]}
        />
        <p className={P}>
          上記は風営法及び公表資料に基づく実務上の整理であり、警察庁が配信形態別に示した公式判断基準ではありません。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項・第31条の7" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />

        <h3 className={H3}>1-2. ライブ配信と録画コンテンツ販売の違い</h3>
        <p className={P}>
          録画コンテンツに限らず、ライブ配信でも顧客に対象映像を伝達する営業であれば届出が必要となり得ます。
        </p>

        <h3 className={H3}>1-3. 顔出しをしなければ届出は不要？</h3>
        <p className={P}>
          顔出しの有無と届出義務は別問題です。匿名のアカウントでも、必要な届出には営業者の氏名又は名称、住所等を記載します。
        </p>
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className={H2}>2. 風営法はAIを利用したライブ配信をどのように規制するのか</h2>

        <h3 className={H3}>2-1. 映像送信型性風俗特殊営業の法律上の定義</h3>
        <p className={P}>
          風営法（風俗営業等の規制及び業務の適正化等に関する法律）第2条第8項は、専ら性的好奇心をそそるため、性的な行為を表す場面又は衣服を脱いだ人の姿態の映像を、電気通信設備を利用して顧客に伝達する営業を規制対象としています。ただし、法律上の放送又は有線放送に該当するものは除かれます。
        </p>
        <p className={P}>
          判断の主な要素は以下のとおりです。
        </p>
        <Figure title="届出が必要な営業かどうかの判断要素">
          <CardGrid
            items={[
              { icon: "video", title: "法令の規定する内容の映像か" },
              { icon: "eye", title: "専ら当該映像を見せ、顧客の性的好奇心をそそる営業か" },
              { icon: "signal", title: "電気通信設備による顧客への映像伝達か" },
              { icon: "shop", title: "営業として行っているか" },
            ]}
          />
          <DownArrow />
          <p className="rounded-xl border-2 border-violet-300 bg-white px-4 py-3 text-center font-bold text-gray-900 leading-relaxed">
            法令上の要件を満たす営業を始める場合、同法第31条の7に基づき届出が必要です。
          </p>
        </Figure>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項・第31条の7" },
          ]}
        />

        <h3 className={H3}>2-2. リアルタイム配信も規制対象となり得る</h3>
        <p className={P}>
          警察庁の2026年7月1日付解釈運用基準第7では、映像には静止画と動画の双方が含まれるとされています。ライブチャットも要件を満たせば規制対象となります。
        </p>

        <h3 className={H3}>2-3. 「人の姿態」とAI生成アバターの関係</h3>
        <p className={P}>
          風営法には人の姿態に関する文言がある一方、性的な行為を表す場面も対象です。架空の人物の映像は実写とは異なる法的評価をする余地がありますが、実在性だけで届出要否が決まるとは限りません。
        </p>
        <p className={P}>
          今回確認した警察庁の公表資料には、AI顔交換・アバター配信に特化した明示的な判断基準は見当たりません。映像の表現と営業実態から個別に検討する必要があります。
        </p>

        <h3 className={H3}>2-4. 有料配信・無料配信・投げ銭による収益化</h3>
        <p className={P}>
          無料配信であっても、有料サービスへの誘導、投げ銭、会員料金等を含む営業実態を確認する必要があります。
        </p>
        <p className={P}>
          解釈運用基準では、サイトの一部について別料金が設定されているなどの事情も判断に関わるとされています。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7の2～4）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-not-required", title: "映像送信型性風俗特殊営業の届出が不要なケースはある？" },
          ]}
        />
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className={H2}>3. 配信形態別に見る風営法の届出要否</h2>

        <Figure
          title="成人向け配信の映像の作られ方と、届出の考え方"
          note="いずれも技術の名称だけでは決まらず、映像の内容や営業の実態に応じて判断します。"
        >
          <div className="space-y-3">
            <FlowRow
              title="AI顔交換"
              steps={[
                { icon: "video", label: "配信者の実写映像" },
                { icon: "face", label: "AIが顔を変換" },
                { icon: "screen", label: "視聴者へ配信" },
              ]}
              result={<StatusLabel tone="need">実写に基づくため、要件を満たせば原則必要</StatusLabel>}
            />
            <FlowRow
              title="人間が操作するアバター"
              steps={[
                { icon: "user", label: "配信者の表情や動き" },
                { icon: "avatar", label: "モデルを描画" },
                { icon: "screen", label: "視聴者へ配信" },
              ]}
              result={<StatusLabel tone="case">表現内容や営業実態に応じて個別判断</StatusLabel>}
            />
            <FlowRow
              title="完全AI生成のバーチャルモデル"
              steps={[
                { icon: "ai", label: "AIが架空の人物を生成" },
                { icon: "signal", label: "自動で配信" },
                { icon: "screen", label: "視聴者へ配信" },
              ]}
              result={<StatusLabel tone="case">個別判断（管轄警察署への事前確認を推奨）</StatusLabel>}
            />
          </div>
        </Figure>

        <h3 className={H3}>3-1. 実在する配信者の顔をAIで変換する場合</h3>
        <p className={P}>
          AI顔交換とは、元の人物の顔を別の外見に置き換える技術で、リアルタイムの実写加工にも用いられます。
        </p>
        <p className={P}>
          実在する配信者の身体や行為の映像が維持され、顔のみが変換されている場合、映像は基本的に実写に基づきます。法令の要件を満たすならば原則として届出が必要と考えられ、変換後の顔が架空の人物であることだけで義務がなくなるわけではありません。
        </p>
        <p className={P}>
          また、他人の顔の無断使用は重大な権利侵害につながるため、許諾の取得やなりすまし防止が必要です。
        </p>

        <h3 className={H3}>3-2. 顔だけでなく身体もAIで加工する場合</h3>
        <p className={P}>
          身体や動作もAIで加工する場合、元の実写映像と送信される映像との関係が複雑になります。加工の程度が大きいほど対象外になるという公表基準はありません。元の映像の利用状況、加工後の表現や営業目的等を踏まえて個別に判断します。
        </p>

        <h3 className={H3}>3-3. 人間がリアルタイムで操作するアバター・VTuberの場合</h3>
        <p className={P}>
          アバター配信では、配信者の表情や動きに応じて2Dイラストや3Dモデルが動きます。必ずしもAIが映像全体を生成するわけではありません。
        </p>
        <p className={P}>
          VTuberの雑談やゲーム実況など、非性的な配信は通常対象外です。
        </p>
        <p className={P}>
          成人向け配信では、実写映像を送信する場合とキャラクターの描画だけを送信する場合を区別します。後者は実写とは異なる評価の余地がありますが、アバターであれば一律対象外とは断定できません。写実性、映像内容、実写併用の有無等を確認します。
        </p>

        <h3 className={H3}>3-4. 完全AI生成のバーチャルモデルが自動配信する場合</h3>
        <p className={P}>
          完全AI生成の架空の人物による配信では、風営法の人の姿態等の映像に当たるかが論点になります。特に写実的な成人向け映像では、一律に届出不要と判断することには慎重であるべきです。
        </p>
        <p className={P}>
          配信を自動化しても、運営し収益を得る個人や法人については、営業主体としての検討が必要です。
        </p>

        <h3 className={H3}>3-5. 一般向け配信と成人向け配信を併用する場合</h3>
        <p className={P}>
          一般向けアカウントでも、成人向け有料配信等を提供する場合は、その部分を含む営業内容を確認します。「専ら」の判断は営業者の意図と営業実態に基づきます。
        </p>
        <RelatedArticles
          articles={[
            { slug: "ai-generated-content-fuei", title: "AI生成のアダルト画像・動画の販売に風営法の届出は必要？" },
          ]}
        />
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className={H2}>4. AIライブ配信システムの提供会社や配信事務所にも届出は必要？</h2>

        <h3 className={H3}>4-1. 実質的な営業主体とは</h3>
        <p className={P}>
          警察庁の解釈運用基準の第18の4(2)は、届出義務を負うのは実質的に映像送信型性風俗特殊営業を営む者であるとしています。単なるホームページ開設サービスや料金回収代行を行う事業者は、一般には営業主体に当たらないと整理されています。
        </p>
        <p className={P}>
          AI技術に関与する会社すべてが届出義務を負うわけではありません。顧客との契約関係、配信の管理権限、収益の帰属等を検討します。
        </p>
        <FigureTable
          head={["事業者の類型", "届出要否の検討ポイント"]}
          rows={[
            { icon: "ai", label: "AIソフトウェア開発・販売会社", value: "技術やツールの提供にとどまるか" },
            { icon: "cloud", label: "AIライブ配信SaaS提供会社", value: "顧客への映像提供事業に関与しているか" },
            { icon: "building", label: "配信事務所・運営代行会社", value: "配信事業を自己の営業として管理しているか" },
            { icon: "screen", label: "配信プラットフォーム運営会社", value: "サービス提供主体・営業実態等" },
            { icon: "user", label: "個人配信者", value: "自ら顧客に映像を提供する営業を営んでいるか" },
          ]}
        />
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          ]}
        />

        <h3 className={H3}>4-2. AI顔交換ソフトウェア・SaaSの提供会社の場合</h3>
        <div className="my-10 md:my-12">
          <CardGrid
            items={[
              {
                icon: "ai",
                title: "技術の提供だけを行う場合",
                body: "利用者が自身の責任で別サービスを通じて配信し、提供会社がソフトウェアや映像加工技術のみを提供する場合、それだけで規制対象の営業主体となるわけではありません。",
              },
              {
                icon: "building",
                title: "自ら配信サービスを運営する場合",
                body: "一方、提供会社自らが成人向け配信サービスを運営して顧客に映像を提供する場合には、技術提供という名目にかかわらず、営業主体に該当する可能性があります。",
              },
            ]}
          />
        </div>

        <h3 className={H3}>4-3. ライブ配信事務所・運営代行会社の場合</h3>
        <p className={P}>
          募集、契約、配信・アカウント管理、料金設定等を担う会社では、単なる支援業務か、自らの営業として配信サービスを提供しているかが重要です。業務委託契約という名称や売上の分配割合だけでは判断できません。
        </p>

        <h3 className={H3}>4-4. 独自のAIライブ配信プラットフォームを運営する場合</h3>
        <p className={P}>
          自社サイトやアプリで顧客に映像を提供する場合、運営会社の営業主体性と、映像の法的該当性をそれぞれ確認します。開発・管理の外部委託だけで営業主体性が否定されるものではありません。
        </p>

        <h3 className={H3}>4-5. 配信者と運営会社の双方が関与する場合</h3>
        <p className={P}>
          事務所の届出によって配信者本人の届出義務が当然に免除されるわけではなく、その逆も同様です。契約関係、役割分担、収益構造に照らし、誰がどの営業を営むかを確認します。
        </p>
        <p className={P}>
          例えば、AI配信システムの月額利用料を配信事業者から受領する会社と、視聴者に対する配信契約を締結し映像提供サービスの対価を受け取る会社とでは、検討すべき事項が異なります。料金の受領だけで営業主体性を決めるのではなく、顧客に対して誰がサービス提供責任を負い、映像の提供を決定・管理しているのかを確認することが実務上のポイントです。
        </p>
        <Figure title="受け取る料金の違い" note="料金の受領だけで営業主体性が決まるわけではありません。">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <FlowRow
              title="システムの利用料を受け取る会社"
              steps={[
                { icon: "user", label: "配信事業者" },
                { icon: "file", label: "月額利用料" },
                { icon: "cloud", label: "システム会社" },
              ]}
            />
            <FlowRow
              title="映像提供の対価を受け取る会社"
              steps={[
                { icon: "users", label: "視聴者" },
                { icon: "contract", label: "配信契約と対価" },
                { icon: "building", label: "映像を提供する会社" },
              ]}
            />
          </div>
        </Figure>
      </section>

      <ConsultButtons lead="AIを利用したライブ配信が届出の対象になるか、必要書類や手続きの進め方について、行政書士がご相談を承ります。" />

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className={H2}>5. ライブ配信プラットフォームにおけるAI利用規約</h2>

        <h3 className={H3}>5-1. ChaturbateにおけるAI生成コンテンツとアバターの取扱い</h3>
        <p className={P}>
          Chaturbateは利用規約の付属文書C（行動規範）Section 2で、AI生成コンテンツ等を規制しています。
        </p>
        <div className="my-10 md:my-12">
          <CardGrid
            cols={3}
            items={[
              {
                icon: "ai",
                title: "第8号",
                tag: "禁止・例外あり",
                body: "リアルタイム生成を含むAI生成コンテンツを禁止していますが、人間がリアルタイムに操作するアバターは例外です。",
              },
              {
                icon: "face",
                title: "第9号",
                tag: "禁止",
                body: "自身の画像によるものを含むディープフェイクを禁止しています。",
              },
              {
                icon: "avatar",
                title: "第14号",
                tag: "事前審査",
                body: "アバター等の利用に事前のコンセプト審査と規約遵守を求めています。",
              },
            ]}
          />
        </div>
        <p className={P}>
          アバターであっても、あらゆるAI加工や表現が許容されるわけではありません。
        </p>
        <Refs
          items={[
            { href: URL_CHATURBATE, label: "Chaturbate利用規約 Appendix C（Section 2、第8・9・14号）" },
          ]}
        />

        <h3 className={H3}>5-2. Stripchatなどの海外ライブ配信サービスを利用する場合</h3>
        <p className={P}>
          海外サービスではリアルタイム加工、本人確認等の規約も確認します。Stripchatについては、今回公開資料からAI顔交換の具体的な許容条件を確認できていないため、運営会社への確認を推奨します。
        </p>

        <h3 className={H3}>5-3. Fanvue・myfansのAIコンテンツガイドラインとの違い</h3>
        <p className={P}>
          Fanvue及びmyfansはAI生成コンテンツの投稿を条件付きで認めています。FanvueではAI使用の明示等が求められ、myfansでは無断での人物利用や誤認を招く表現等が禁止されています。ただし投稿の許容とリアルタイム配信の許容は同じではありません。
        </p>
        <Refs
          items={[
            { href: URL_FANVUE, label: "Fanvue Community Guidelines（D. AI-Generated Media）" },
            { href: URL_MYFANS, label: "myfans AIコンテンツガイドライン" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fanvue-ai-model-fuei", title: "FanvueでAIモデルを運営する場合の届出要否" },
            { slug: "myfans-ai-content-fuei", title: "myfansでAI生成画像・動画を販売する場合の届出要否" },
          ]}
        />

        <h3 className={H3}>5-4. プラットフォームの利用規約と日本の風営法は別問題</h3>
        <p className={P}>
          サービス上の配信許可は日本での営業の適法性を保証せず、届出を済ませても規約違反は許容されません。法令と利用規約の双方を確認します。
        </p>
      </section>

      {/* sec6 */}
      <section id="sec6" className="mb-12 scroll-mt-24">
        <h2 className={H2}>6. AIライブ配信事業を始める前に確認すべき法律と手続き</h2>

        <Figure title="風営法の届出とは別に確認すること">
          <CardGrid
            cols={3}
            items={[
              { icon: "face", title: "肖像権・プライバシー・名誉", body: "他人の顔、声、身体等の無断利用" },
              { icon: "lock", title: "個人情報保護法", body: "顔画像等の利用目的や安全管理" },
              { icon: "scale", title: "刑法第175条", body: "AI加工映像にも適用され得る" },
              { icon: "copy", title: "著作権法", body: "他人の写真・動画等の利用" },
              { icon: "contract", title: "AV出演被害防止・救済法", body: "出演契約、撮影、公表等" },
              { icon: "screen", title: "配信サービスの利用規約", body: "AIの利用条件や本人確認等" },
            ]}
          />
        </Figure>

        <h3 className={H3}>6-1. ディープフェイクと肖像権・プライバシー</h3>
        <p className={P}>
          他人の顔、声、身体等の無断利用は肖像権、プライバシー、名誉等を侵害し得ます。2025年3月18日付政府答弁書でも、具体的事情に応じて名誉毀損罪や侮辱罪等が成立し得るとされています。
        </p>
        <p className={P}>
          顔画像等が個人情報に該当する場合は、利用目的や安全管理等にも注意が必要です。
        </p>
        <Refs
          items={[
            { href: URL_SHUGIIN, label: "衆議院・性的ディープフェイクに関する政府答弁書" },
            { href: URL_PRIVACY, label: "個人情報保護法" },
          ]}
        />

        <h3 className={H3}>6-2. 刑法第175条及び著作権法との関係</h3>
        <p className={P}>
          AI加工映像にも刑法第175条の規制が適用され得ます。他人の写真・動画等には著作権上の問題も生じ得ます。風営法の届出はコンテンツの適法性を保証しません。
        </p>
        <Refs
          items={[
            { href: URL_PENAL, label: "刑法第175条" },
            { href: URL_BUNKA, label: "文化庁・AIと著作権について" },
          ]}
        />

        <h3 className={H3}>6-3. 出演者の同意とAV出演被害防止・救済法</h3>
        <p className={P}>
          実在する出演者については自由意思に基づく同意を得て、撮影・加工・配信・二次利用の契約条件を明確にすることが重要です。
        </p>
        <p className={P}>
          AV出演被害防止・救済法は、第2条に定める性行為映像制作物に関する出演契約、撮影、公表等を規律します。録画・アーカイブの制作・公表等を含む配信では適用関係に注意が必要であり、ライブ配信という名称だけで適用の有無は断定できません。
        </p>
        <Refs
          items={[
            { href: URL_AV, label: "AV出演被害防止・救済法第2条" },
            { href: URL_GENDER, label: "内閣府・法律の内容を知りたい方へ" },
          ]}
        />

        <h3 className={H3}>6-4. 映像送信型性風俗特殊営業の届出に必要な書類</h3>
        <p className={P}>
          届出は事務所所在地の管轄警察署を通じて公安委員会に行い、施行規則第58条第2項により営業開始予定日の10日前までに提出します。
        </p>
        <Figure title="届出から営業開始までの流れ">
          <Steps
            items={[
              { title: "必要書類を準備" },
              { title: "管轄警察署に提出", body: "営業開始予定日の10日前まで" },
              { title: "営業開始" },
              { title: "開始後も規制を遵守", body: "18歳未満の利用禁止等" },
            ]}
          />
        </Figure>
        <p className={P}>
          警視庁が公表する主な必要書類は以下のとおりです。
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-gray-700 leading-relaxed mb-4">
          <li>映像送信型性風俗特殊営業営業開始届出書</li>
          <li>営業の方法を記載した書類</li>
          <li>事務所の使用権原に関する書類</li>
          <li>住民票</li>
          <li>法人の場合は定款、登記事項証明書及び役員の住民票</li>
        </ul>
        <p className={P}>
          届出の流れや書類の準備については、
          <Link href="/blog/video-fuuei-notification" className="text-violet-700 hover:underline">
            映像送信型性風俗特殊営業の届出手順
          </Link>
          で詳しく解説しています。
        </p>
        <p className={P}>
          警察庁の解釈運用基準では届出は営業ごと、通常はウェブサイト単位とされています。営業用URL等や、他者の自動公衆送信装置を利用する場合にはその設置者の情報も整理します。届出後も風営法第31条の8第2項の18歳未満の利用禁止等を遵守する必要があります。
        </p>
        <Refs
          items={[
            { href: URL_MPD, label: "警視庁・性風俗関連特殊営業の届出" },
            { href: URL_RULE, label: "風営法施行規則第58条" },
          ]}
        />

        <h3 className={H3}>6-5. 事業開始前の確認チェックリスト</h3>
        <ul className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 space-y-2 text-gray-700 leading-relaxed mb-4">
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>配信映像の種類、実写素材の有無、AI加工の範囲</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>本人確認、出演者の同意、素材等の利用許諾</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>事業者間の契約、営業主体及び収益の帰属</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>配信プラットフォームの利用規約とAI利用条件</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>事務所所在地、営業に使用するURL、既存届出の内容</span>
          </li>
        </ul>
        <RelatedArticles
          articles={[
            { slug: "fuei-police-jurisdiction", title: "映像送信型性風俗特殊営業の届出はどの警察署に出す？" },
          ]}
        />
      </section>

      {/* sec7 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className={H2}>7. AI顔交換・アバター配信と風営法に関するよくある質問</h2>

        <div className="space-y-4">
          {meta.faqs!.map((f, i) => (
            <div key={f.question} id={`q${i + 1}`} className="bg-white border border-gray-200 rounded-xl p-5 scroll-mt-24">
              <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
                Q{i + 1}. {f.question}
              </h3>
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 text-gray-900 text-sm font-bold">
                  A
                </span>
                <p className="text-gray-700 leading-relaxed">{f.answer}</p>
              </div>
              {FAQ_REFS[i + 1] && (
                <div className="mt-3">
                  <Refs items={FAQ_REFS[i + 1]} />
                </div>
              )}
              {FAQ_RELATED[i + 1] && (
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  関連記事：
                  <Link href={`/blog/${FAQ_RELATED[i + 1].slug}`} className="text-violet-700 hover:underline">
                    {FAQ_RELATED[i + 1].title}
                  </Link>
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
          AI顔交換・アバター配信の届出要否は技術の名称ではなく、映像内容、営業目的、実質的な営業主体等で判断します。技術提供と営業運営を区別し、風営法上の届出、契約条件、コンテンツ自体の適法性をそれぞれ確認しましょう。
        </p>
        <p className={P}>
          <Link href="/" className="text-violet-700 hover:underline">なないろ風営届出サポート</Link>
          では、映像送信型性風俗特殊営業の届出要否に関するご相談、届出書類の作成等に、経験豊富な2名の行政書士が対応します。AIを利用する事業についてもお気軽にご相談ください。
        </p>
      </section>

      {/* 参考資料・出典、情報確認日、注意書き（長いため折りたたみ。内容は初期HTMLに含まれる） */}
      <section className="mb-12">
        <details className="border border-gray-200 rounded-xl p-4 md:p-5">
          <summary className="cursor-pointer font-bold text-gray-900">参考資料・出典</summary>
          <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm leading-relaxed">
            <li><Ext href={URL_LAW}>風俗営業等の規制及び業務の適正化等に関する法律（e-Gov）</Ext></li>
            <li><Ext href={URL_RULE}>風営法施行規則（e-Gov）</Ext></li>
            <li><Ext href={URL_NPA}>警察庁・風営法等の解釈運用基準（2026年7月1日）</Ext></li>
            <li><Ext href={URL_MPD}>警視庁・性風俗関連特殊営業の届出</Ext></li>
            <li><Ext href={URL_CHATURBATE}>Chaturbate Community Code of Conduct（Appendix C）</Ext></li>
            <li><Ext href={URL_FANVUE}>Fanvue Community Guidelines</Ext></li>
            <li><Ext href={URL_MYFANS}>myfans AIコンテンツガイドライン</Ext></li>
            <li><Ext href={URL_SHUGIIN}>衆議院・ディープフェイク技術を悪用した性的コンテンツに関する質問に対する答弁書（2025年3月18日）</Ext></li>
            <li><Ext href={URL_PRIVACY}>個人情報保護法（e-Gov）</Ext></li>
            <li><Ext href={URL_PENAL}>刑法（e-Gov）</Ext></li>
            <li><Ext href={URL_BUNKA}>文化庁・AIと著作権について</Ext></li>
            <li><Ext href={URL_AV}>AV出演被害防止・救済法（e-Gov）</Ext></li>
            <li><Ext href={URL_GENDER}>内閣府・AV出演被害防止・救済法の内容</Ext></li>
          </ul>
          <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600 leading-relaxed space-y-2">
            <p>
              情報確認日：2026年12月31日
            </p>
            <p>
              本記事は公表資料に基づく一般的な情報及び実務上の考察であり、個別の配信形態について警察署又はプラットフォーム運営会社に照会した結果を示すものではありません。法令や利用規約の改定、具体的な営業内容等によって取扱いが異なる場合があります。
            </p>
          </div>
        </details>
      </section>

      <RelatedArticles
        articles={[
          { slug: "live-agency-start", title: "ライブ配信事務所の開業手続き｜風営法・届出・注意点まとめ" },
          { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
