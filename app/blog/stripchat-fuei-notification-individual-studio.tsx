// app/blog/stripchat-fuei-notification-individual-studio.tsx
import type { ReactNode } from "react";
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import RelatedArticles from "../components/RelatedArticles";
import ConsultButtons from "../components/ConsultButtons";
import { Answer, Figure, FigureTable, FlowRow, KeyPoint, StatusLabel, Steps } from "../components/ArticleFigures";
import Image from "next/image";
import Link from "next/link";

export const meta: PostMeta = {
  slug: "stripchat-fuei-notification-individual-studio",
  title: "Stripchat（ストリップチャット）の風営法届出は個人でも必要？事務所所属の場合との違いを行政書士が解説",
  description:
    "Stripchat（ストリップチャット）の風営法届出は個人でも必要？個人配信とチャットレディ事務所所属・スタジオ運営の違い、海外サイトの扱い、営業者の判断基準、必要書類・費用・独立時の手続きを行政書士が解説します。",
  keywords: [
    "Stripchat 風営法 届出",
    "ストチャ 届出",
    "ストリップチャット 届出",
    "Stripchat 個人 届出",
    "チャットレディ 事務所 風営法",
    "スタジオアカウント 届出",
  ],
  ogImage: "/stripchat_fuei.png",
  hideLegalReferences: true,
  robots: "index, follow",
  publishedTime: "2027-01-01T00:00:00+09:00",
  modifiedTime: "2027-01-01T00:00:00+09:00",
  isPublished: true,
  cat: "プラットフォーム・個人",
  date: "2027-01-01",
  faqs: [
    {
      question: "ストチャに登録した個人は全員が風営法の届出をする必要がありますか？",
      answer:
        "登録の事実だけでは決まりません。国内で映像送信型性風俗特殊営業に該当する営業を実質的に営む者が届出義務を負います。活動内容と営業主体に加え、配信に使うURLが事務所のものか、個人に割り当てられたものかも踏まえて判断します。",
    },
    {
      question: "事務所に所属していれば個人の届出は不要ですか？",
      answer:
        "必ずしも不要とはいえません。個人に営業としての主体性がなく、事務所が届け出たURLに出演するだけであれば、出演者自身が同一営業を別に届け出る必要がない場合があります。一方、所属していても、個人に営業としての主体性があり、スタジオアカウントではなく個人に割り当てられたURLで対象営業に当たる配信をする場合は、個人ごとに届出が必要です。",
    },
    {
      question: "スタジオの届出番号が分かれば自分の届出番号として使えますか？",
      answer:
        "他者の届出番号を自分の営業の番号として使用することはできません。事務所の営業に従事している場合は、事務所の届出がその営業を対象としているか確認してください。",
    },
    {
      question: "海外のサイトで海外から報酬を受け取る場合も対象ですか？",
      answer:
        "日本国内で対象営業を営んでいる場合は、設備の所在地が国外であることだけを理由に届出が不要になるわけではありません。国内での営業実態を確認してください。",
    },
    {
      question: "事務所を辞めて個人に変わる場合は届出が必要ですか？",
      answer:
        "独立後にご自身が新たに対象営業を営む場合は、原則として、個人としての営業開始届出が必要です。所属事務所の届出確認書をそのまま引き継ぐことはできません。",
    },
    {
      question: "個人の自宅を事務所として届け出られますか？",
      answer:
        "営業の本拠としての実態があり、事務所としてその場所を使用する権原が認められる場合は、自宅を事務所として届け出られることがあります。賃貸借契約や使用承諾の要否などを事前に確認しましょう。",
    },
    {
      question: "Stripchatから本人確認を求められました。風営法の届出も完了したという意味ですか？",
      answer:
        "いいえ。プラットフォーム上の本人確認と、日本の公安委員会に対する営業開始届出は別の手続きです。今回確認した公開情報からは、日本向けの全アカウントに一律に届出番号の提出が求められているかまでは確認できません。個別に通知を受けた場合は、求められている書類や提出方法をStripchat公式サポートに確認してください。",
    },
    {
      question: "風営法の届出は登録後でも間に合いますか？",
      answer:
        "アカウント登録自体と営業開始は区別して考えます。対象営業を営む予定なら、実際の営業開始予定日の10日前までに適切な届出を提出しなければなりません。既に営業していた場合は過去の無届状態の有無も含めて相談してください。",
    },
  ],
};

const URL_LAW = "https://laws.e-gov.go.jp/law/323AC0000000122";
const URL_RULE = "https://laws.e-gov.go.jp/law/360M50400000001/";
const URL_FORM33 = "https://laws.e-gov.go.jp/data/Rule/360M50400000001/626405_1/pict/2FH00000024182.pdf";
const URL_NPA = "https://www.npa.go.jp/laws/notification/seian/hoan/hoantsutatu2/R080701kaisiyaku.pdf";
const URL_MPD = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/todokede.html";
const URL_FORM31 = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/style/style2.files/style31.pdf";
const URL_FORM32 = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/style/style2.files/style32.pdf";
const URL_MIYAGI = "https://www.police.pref.miyagi.jp/seian/kyoninka/fuuzokumenyu/eizosfzk.html";
const URL_SUPPORT = "https://support.stripchat.com/hc/en-us";

// FAQ番号 → 回答文中のリンク（label は回答文に含まれる文字列）
const FAQ_LINKS: Record<number, { href: string; label: string }> = {
  7: { href: URL_SUPPORT, label: "Stripchat公式サポート" },
};

// FAQ番号 → 関連記事
const FAQ_RELATED: Record<number, { slug: string; title: string }> = {
  6: { slug: "office-requirement", title: "レンタルオフィスでも届出できる？風営法の事務所要件" },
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

// 回答文のうち link.label に一致する部分だけをリンクにする（FAQの構造化データと表示文を一致させるため）
function LinkedText({ text, link }: { text: string; link?: { href: string; label: string } }) {
  const at = link ? text.indexOf(link.label) : -1;
  if (!link || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <Ext href={link.href}>{link.label}</Ext>
      {text.slice(at + link.label.length)}
    </>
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
          alt="Stripchatの風営法届出は個人でも必要？事務所所属の場合との違いを行政書士が解説"
          fill
          sizes="(max-width: 768px) 100vw, 692px"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* 導入文・冒頭の結論 */}
      <p className={P}>
        Stripchat（ストリップチャット、通称ストチャ）で活動する際、「海外サイトでも日本の風営法の届出は必要か」「チャットレディ事務所に所属していれば個人の届出は不要か」と疑問に思う方もいるでしょう。
      </p>
      <KeyPoint>
        日本国内でStripchatを利用し、映像送信型性風俗特殊営業に該当する営業を個人で営む場合は、原則として本人が営業開始の届出を行います。チャットレディ事務所が実質的な営業者で、その事務所が届け出た営業に出演するだけであれば、出演者自身が同じ営業について別途届け出る必要は通常ないと考えられます。
      </KeyPoint>
      <p className={P}>
        事務所と契約しているかという形式だけでは、届出を行う人は決まりません。誰が運営方針を決め、売上を管理し、顧客対応に責任を負っているのかを確認することが重要です。
      </p>
      <Refs
        items={[
          { href: URL_LAW, label: "風営法第2条第8項・第31条の7" },
          { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
        ]}
      />
      <p className={P}>
        「所属事務所」は、配信者の活動を管理・支援する事業者を指します。届出先を決める際の「事務所」は、営業の本拠となる場所を指します。
      </p>

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>海外サイトのStripchatで日本の風営法上の届出が必要になる場合</li>
          <li>個人配信者と所属事務所のどちらが届出を行うかを見極める5つのポイント</li>
          <li>所属事務所の届出に自分の活動が含まれるかを確認する方法</li>
          <li>個人で届け出る際の必要書類、期限と費用</li>
          <li>スタジオ運営や独立・移籍に伴う手続きの注意点</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">Stripchatの配信で風営法の届出が必要になるのはどのような場合？</a></li>
          <li><a href="#sec2" className="hover:underline">個人配信と事務所所属では誰が届出を行うのか</a></li>
          <li><a href="#sec3" className="hover:underline">営業者を見極めるための5つの確認ポイント</a></li>
          <li><a href="#sec4" className="hover:underline">所属事務所の届出に自分の配信が含まれるかを確認するチェックリスト</a></li>
          <li><a href="#sec5" className="hover:underline">Stripchatで個人が届出を行う場合の手続き</a></li>
          <li><a href="#sec6" className="hover:underline">スタジオ運営者・チャットレディ事務所が注意すべきこと</a></li>
          <li><a href="#sec7" className="hover:underline">事務所から独立・移籍する際に風営法上の手続きは必要か</a></li>
          <li><a href="#sec8" className="hover:underline">すでにStripchatで活動しているが届出をしていない場合</a></li>
          <li><a href="#sec9" className="hover:underline">Stripchatの届出にかかる費用はどれくらいか</a></li>
          <li>
            <a href="#sec10" className="hover:underline">Stripchatの風営法届出に関するよくある質問（FAQ）</a>
            <ul className="mt-1.5 space-y-1 text-sm">
              {meta.faqs!.map((f, i) => (
                <li key={f.question}>
                  <a href={`#q${i + 1}`} className="hover:underline">Q{i + 1}. {f.question}</a>
                </li>
              ))}
            </ul>
          </li>
          <li><a href="#sec11" className="hover:underline">まとめ</a></li>
        </ol>
      </nav>

      {/* sec1 */}
      <section id="sec1" className="mb-12 scroll-mt-24">
        <h2 className={H2}>1. Stripchatの配信で風営法の届出が必要になるのはどのような場合？</h2>

        <h3 className={H3}>1-1. 映像送信型性風俗特殊営業とは</h3>
        <p className={P}>
          風俗営業等の規制及び業務の適正化等に関する法律（以下「風営法」といいます。）第2条第8項は、客の性的好奇心をそそるため、専ら性的な行為を表す場面や衣服を脱いだ人の姿態の映像を、電気通信設備を通じて客に見せる営業を映像送信型性風俗特殊営業と定めています。同項で除外される放送などは対象外です。
        </p>
        <p className={P}>
          警察庁が2026年7月1日付で示した解釈運用基準の第7では、動画に限らず静止画像も含むこと、営業目的と実際の事業内容に照らして該当性を判断することが説明されています。
        </p>
        <p className={P}>
          そのため、インターネット上のライブ配信であっても、法律の定義に該当する営業であれば届出の対象となります。反対に、Stripchatというサービスを利用している事実だけで、すべてのアカウントや活動が直ちに対象営業に該当するわけではありません。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />

        <h3 className={H3}>1-2. Stripchatは海外サイトだから届出が不要というわけではない</h3>
        <p className={P}>
          警察庁の解釈運用基準第18の4では、国内で営業を営む者について、映像が保存される設備が国外にあっても届出対象となることが示されています。
        </p>
        <p className={P}>
          したがって、日本の自宅や国内の事務所などを本拠として対象営業を営む個人・法人は、利用サイトの所在地や通貨、海外から受け取る報酬であることだけを理由に届出を免れるわけではありません。
        </p>
        <p className={P}>
          営業者が国外を拠点とする場合や、国内外の複数事業者が関与する場合は、国内での営業実態を個別に検討します。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4（7））" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-overseas-server", title: "海外サーバーのアダルトサイトでも届出は必要？" },
          ]}
        />

        <h3 className={H3}>1-3. 映像送信型性風俗特殊営業の開始には届出が必要</h3>
        <p className={P}>
          映像送信型性風俗特殊営業に必要なのは、通常の風俗営業許可とは異なる営業開始届出です。風営法第31条の7第1項では、対象営業を始めようとする者に対し、事務所所在地を管轄する公安委員会への届出を義務付けています。
        </p>
        <p className={P}>
          実務上は管轄警察署に提出します。届出によってコンテンツの適法性が包括的に保証されるわけではありません。
        </p>
        <p className={P}>
          また、サービス内で行うアカウント認証や本人確認は、公安委員会に対する法定届出に代わるものではありません。アカウントを利用できる状態になっても、日本国内の営業開始に必要な手続きが完了しているかは別に確認してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第1項" },
          ]}
        />
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className={H2}>2. 個人配信と事務所所属では誰が届出を行うのか</h2>

        <p className={P}>
          <Ext href={URL_SUPPORT}>Stripchatの公式サポートセンター</Ext>
          では、モデル向けとスタジオ向けの案内が区別され、アカウントの確認やモデル管理、スタジオの報酬に関する項目が設けられています。もっとも、こうしたプラットフォーム内の区分と、日本の風営法における営業者の認定は一致するとは限りません。
        </p>
        <p className={P}>
          以下は、風営法上の対象となる営業を前提に、活動形態ごとの考え方を整理したものです。
        </p>
        <FigureTable
          head={["活動形態","届出の考え方"]}
          rows={[
            { icon: "user", label: "独立した個人が営業を営む", value: "法の対象営業であれば、本人が届出を行う必要がある。" },
            { icon: "building", label: "事務所が営業者となり、所属出演者がその営業に従事する", value: "個人に営業としての主体性がなく、所属事務所が届け出たURLに出演するだけであれば、通常、出演者が同じ営業について別途届け出る必要はないと考えられる。" },
            { icon: "contract", label: "個人が営業者で、事務所は配信支援や事務代行のみを行う", value: "本人が対象営業を営む場合は、所属事務所の届出とは別に本人が届け出る。" },
            { icon: "layers", label: "個人活動と事務所の営業を並行する", value: "それぞれの営業主体、営業ページ、既存の届出の範囲を確認する。" },
            { icon: "video", label: "スタジオ・事務所自体が営業を営む", value: "実際に対象営業を営む個人事業主又は法人が届け出る。" },
          ]}
        />
        <Figure
          title="活動形態ごとの「届け出る人」"
          note="風営法上の対象となる営業を前提とした整理です。事務所と契約しているかどうかだけでは決まりません。"
        >
          <div className="space-y-3">
            <FlowRow
              title="ケース1：事務所に所属せず個人で活動"
              steps={[
                { icon: "user", label: "本人が営業を営む" },
                { icon: "file", label: "本人が届け出る" },
              ]}
            />
            <FlowRow
              title="ケース2：事務所の営業に出演者として従事"
              steps={[
                { icon: "building", label: "事務所が営業を営む" },
                { icon: "file", label: "事務所が届け出る" },
                { icon: "video", label: "本人は出演のみ" },
              ]}
              result={<StatusLabel tone="none">本人に営業としての主体性がなく、事務所が届け出たURLに出演するだけなら、通常、別途の届出は不要と考えられる</StatusLabel>}
            />
            <FlowRow
              title="ケース3：所属していても実態は個人営業"
              steps={[
                { icon: "building", label: "事務所は支援のみ" },
                { icon: "user", label: "本人が営業を営む" },
                { icon: "file", label: "本人が届け出る" },
              ]}
              result={<StatusLabel tone="need">本人に営業としての主体性があり、個人に割り当てられたURLで配信する場合は、個人ごとに届出が必要</StatusLabel>}
            />
          </div>
        </Figure>

        <h3 className={H3}>ケース1：事務所に所属せず個人で活動する場合</h3>
        <p className={P}>
          個人が自身の責任でアカウントを契約・管理し、営業方針を決め、自分の事業として報酬を受け取る形態では、その個人が実質的な営業者と評価される可能性が高まります。
        </p>
        <p className={P}>
          契約当事者、事業上の意思決定、金銭の流れが本人に集約されていることは重要な判断要素です。
        </p>
        <p className={P}>
          法人でないこと、副業や少額の収益であることによって一律に免除されるわけではありません。税務署への開業届や確定申告も、風営法の届出とは別の手続きです。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-side-business", title: "映像送信型性風俗特殊営業の届出は副業でも必要？" },
          ]}
        />

        <h3 className={H3}>ケース2：事務所が実質的な営業を行い、その所属出演者として活動する場合</h3>
        <p className={P}>
          事務所が営業主体としてプラットフォームとの契約や収益の管理、営業に関する判断、顧客対応上の責任などを担い、出演者がその事務所の営業の一環として従事する場合を考えます。
        </p>
        <p className={P}>
          Stripchatでは、事務所は通常、スタジオアカウントと固有のURLを持っています。事務所が届出を行う場合は、そのURLが届出の対象となります。
        </p>
        <p className={P}>
          個人に営業としての主体性がなく、所属事務所が適切に届け出たURLに出演するだけであれば、通常、その出演者が同じ営業について別途届け出る必要はないと考えられます。警察庁の解釈運用基準は、実質的に営業を営むと認められる者が届出義務を負うとしています。
        </p>
        <p className={P}>
          ただし、事務所から「うちは風営法の届出をしているので大丈夫」と説明を受けた場合にも、その事業者の届出が現在の活動を対象としているかを確認しましょう。別の事業や異なる営業ページの届出では、現在の活動がその範囲に入っているとは限りません。
        </p>
        <p className={P}>
          雇用契約・業務委託契約という名称だけでなく、契約内容と実際の業務も確認する必要があります。
        </p>

        <h3 className={H3}>ケース3：事務所に所属しているが実態は独立した個人営業の場合</h3>
        <p className={P}>
          事務所に登録していても、提供されている支援が機材・場所の貸出、経理補助、翻訳、問い合わせ対応の補助、報酬受取の代行にとどまる場合があります。
        </p>
        <p className={P}>
          支援を受けつつ本人が自ら対象営業を営むなら、その個人について届出の要否を検討します。
        </p>
        <p className={P}>
          また、事務所に所属していても、個人に営業としての主体性があり、スタジオアカウントではなく個人に割り当てられたURLで配信する場合は、個人ごとに届出が必要です。
        </p>
        <p className={P}>
          警察庁の解釈運用基準では、単にホームページ開設サービスや料金回収の代行を行っている者は、一般に届出義務を負う営業者には当たらないと整理されています。この考え方からも、サポートを提供する者と実際に営業を営む者は区別して検討することが重要です。
        </p>
        <p className={P}>
          一方、所属事務所が未届であっても、出演者が個人名義で届け出れば解決するとは限りません。所属事務所が実質的な営業者であれば、その事業者自身が届出義務を履行する必要があります。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4（2））" },
          ]}
        />
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className={H2}>3. 営業者を見極めるための5つの確認ポイント</h2>

        <p className={P}>
          個人名義と事務所名義の判断に迷った場合は、以下の項目を確認してください。ここで示す項目は実態整理のための目安であり、該当する項目の数で営業者が決まるものではありません。
        </p>

        <h3 className={H3}>3-1. プラットフォームや事務所との契約当事者は誰か</h3>
        <p className={P}>
          個人とプラットフォーム、事務所と個人、事務所とプラットフォームの関係を分けて確認します。
        </p>
        <p className={P}>
          契約書の署名者、規約への同意主体、アカウントの権利、営業上の権限と責任を確認してください。
        </p>

        <h3 className={H3}>3-2. 営業に関する意思決定を行うのは誰か</h3>
        <p className={P}>
          営業方針、事業の継続・停止、顧客対応に関する判断、利用規約違反などがあった際の対応を誰が担うのかを確認します。
        </p>
        <p className={P}>
          出演者の意思や安全を尊重することを前提に、所属事務所が運営を補助するだけなのか、自ら営業を行うのかを整理します。
        </p>

        <h3 className={H3}>3-3. 売上や報酬はどのように管理されているか</h3>
        <p className={P}>
          報酬の受取先、売上の帰属、事務所に支払う手数料、費用負担、帳簿や精算書の管理方法を確認してください。
        </p>
        <p className={P}>
          事務所の口座を経由しても単なる回収代行の場合があります。一方、事務所が自己の営業として売上を計上し、出演者に対価を支払う場合は異なる評価につながり得ます。入金先や報酬割合のみでは営業者を断定できません。
        </p>

        <h3 className={H3}>3-4. 現在の届出確認書と営業実態は一致しているか</h3>
        <p className={P}>
          事務所が届出済みと説明している場合は、届出に記載されている営業者の氏名・法人名、営業の呼称、事務所所在地、対象となる営業ページなどを確認します。届出確認書に記載されない詳細は、届出書の控え等の資料で確認する必要があります。
        </p>
        <p className={P}>
          届出確認書の番号だけを共有されても、その番号が自身の活動を含む営業について発行されたものか判断できないことがあります。事務所には、当該活動が届出済みの営業に含まれるとする根拠について説明を求めてください。
        </p>

        <h3 className={H3}>3-5. 事務所を離れた後も同じ活動を継続できる契約なのか</h3>
        <p className={P}>
          所属事務所から独立する場合、契約の終了だけで風営法上の手続きが完了するわけではありません。営業主体や事務所所在地が変わることで、新たな届出が必要になる可能性があります。
        </p>
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className={H2}>4. 所属事務所の届出に自分の配信が含まれるかを確認するチェックリスト</h2>

        <p className={P}>
          事務所に所属予定の方や既に所属している方は、次の事項を確認するとよいでしょう。
        </p>
        <FigureTable
          head={["事務所への確認事項","確認したい理由"]}
          rows={[
            { icon: "file", label: "映像送信型の営業開始届出をしているか", value: "別種の風俗営業許可・届出では対象営業を扱えないため。" },
            { icon: "user", label: "届け出た営業者は誰か", value: "事務所の法人名・個人事業主名と実際の契約相手が一致しているか確認するため。" },
            { icon: "screen", label: "自分の活動はその営業に含まれるか", value: "事務所の他の営業ではなく現在の活動に関する届出か判断するため。" },
            { icon: "contract", label: "個人として独立営業を行う契約になっていないか", value: "事務所所属でも本人が実質的な営業者である場合があるため。" },
            { icon: "globe", label: "契約終了・移籍時の扱いはどうなるか", value: "営業主体の変更や個人の新規届出の検討が必要となり得るため。" },
          ]}
        />
        <p className={P}>
          例えば、所属事務所には次のように尋ねてみましょう。
        </p>
        <blockquote className="my-6 border-l-4 border-violet-300 bg-gray-50 rounded-r-xl px-4 py-3 md:px-5 md:py-4 text-gray-800 leading-relaxed">
          「映像送信型性風俗特殊営業の届出は、どなたの名義で行っていますか。私のStripchatの配信ページも、その届出の対象に含まれていますか」
        </blockquote>
        <p className={P}>
          他者の届出番号を本人の番号として使わないでください。他の出演者の本人確認資料などは不用意に取得せず、必要な範囲で情報の提示を求めましょう。
        </p>
        <p className={P}>
          事務所が回答できない、説明と契約内容が一致しないといった場合は、活動を始める前に管轄警察署又は行政書士に営業実態を説明し、届出の要否や届出主体を確認することをおすすめします。
        </p>
        <Refs
          items={[
            { href: URL_FORM33, label: "映像送信型性風俗特殊営業届出確認書（別記様式第33号・PDF）" },
          ]}
        />
      </section>

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className={H2}>5. Stripchatで個人が届出を行う場合の手続き</h2>

        <Figure title="届出の流れ">
          <Steps
            items={[
              { title: "営業内容と営業主体を整理" },
              { title: "事務所所在地と管轄を確認" },
              { title: "届出書と添付書類を準備" },
              { title: "管轄警察署に提出", body: "営業開始予定日の10日前まで" },
              { title: "確認書を受領し、変更を管理" },
            ]}
          />
        </Figure>

        <h3 className={H3}>STEP 1：営業内容と営業主体を整理する</h3>
        <p className={P}>
          活動が風営法第2条第8項の対象営業に該当するか、誰が営業者かを整理します。必要に応じて契約書、事務所の説明、報酬管理の資料を用意してください。
        </p>

        <h3 className={H3}>STEP 2：事務所所在地と管轄警察署を確認する</h3>
        <p className={P}>
          風営法第31条の7に基づく届出先は、営業の本拠となる事務所の所在地を管轄する公安委員会です。実際の提出窓口となる管轄警察署の担当部署に事前に確認してください。
        </p>
        <p className={P}>
          配信場所と契約・経理等を継続的に管理する場所が異なる場合は、どこが事務所に当たるか個別に検討します。
        </p>
        <p className={P}>
          自宅を事務所として利用できる場合もありますが、賃貸借契約や管理規約、所有者の使用承諾など、物件を事務所として使用する権原が問題になります。住所だけを借りる形式ではなく、営業の本拠としての実態があるかを確認してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の3・4）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-police-jurisdiction", title: "映像送信型性風俗特殊営業の届出はどの警察署に出す？" },
            { slug: "fuei-home-office", title: "自宅でも映像送信型性風俗特殊営業の届出はできる？" },
          ]}
        />

        <h3 className={H3}>STEP 3：営業開始届出書と添付書類を準備する</h3>
        <p className={P}>
          警視庁の公開案内では、映像送信型性風俗特殊営業の営業開始届出に必要な資料として以下が示されています。
        </p>
        <FigureTable
          head={["書類","準備の際の注意点"]}
          rows={[
            { icon: "file", label: "営業開始届出書（別記様式第31号）", href: URL_FORM31, value: "営業者、営業の呼称、事務所所在地、営業ページを識別する情報等を正確に記載する。" },
            { icon: "contract", label: "営業の方法を記載した書類（別記様式第32号）", href: URL_FORM32, value: "広告宣伝の方法、18歳未満の利用禁止を明示する方法、18歳未満の者を客としないための措置を記載する。" },
            { icon: "building", label: "事務所の使用権原を示す資料", value: "賃貸借契約書、使用承諾書、建物の登記事項証明書等、物件の状況に応じて準備する。" },
            { icon: "user", label: "住民票の写し", value: "個人の場合は本人のものを準備する。警視庁では本籍（外国人の場合は国籍）の記載があるものを求めている。" },
            { icon: "layers", label: "法人関係書類（法人の場合）", value: "法人の定款、登記事項証明書、役員全員の住民票等を準備する。" },
          ]}
        />
        <p className={P}>
          上記は警視庁の公表例です。物件の状況や営業形態、管轄警察署により追加の確認事項が異なる場合があります。
        </p>
        <p className={P}>
          営業ページのURLなども整理し、記載すべき情報が不明な場合は推測で補わず管轄警察署に相談してください。
        </p>
        <Refs
          items={[
            { href: URL_MPD, label: "警視庁・性風俗関連特殊営業の届出（映像送信型）" },
          ]}
        />

        <h3 className={H3}>STEP 4：営業開始予定日の10日前までに提出する</h3>
        <p className={P}>
          風営法施行規則第58条第2項は、営業開始届出書を開始予定日の10日前までに提出することを定めています。これはサイトへの登録後10日以内という意味ではなく、営業を開始する前に守るべき法定期限です。
        </p>
        <p className={P}>
          警察庁の解釈運用基準では、法定の添付書類を付けずに届出書を提出した場合、届出義務を履行したとは認められないとされています。物件関係書類の取り寄せや不備の補正に時間を要することがあるため、営業開始予定日から逆算して準備しましょう。
        </p>
        <p className={P}>
          「10日前まで」は届出書の提出期限です。届出確認書が提出から10日後に交付されるという意味ではありません。受領方法や交付時期は管轄警察署に確認してください。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第58条第2項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の7）" },
          ]}
        />

        <h3 className={H3}>STEP 5：届出確認書を受領し、営業内容の変更を管理する</h3>
        <p className={P}>
          届出確認書は、公安委員会が届出を受けたことを確認するために交付する書類です。風営法施行規則第61条には確認書の様式及び再交付に関する規定があります。
        </p>
        <p className={P}>
          交付後は届出書の控えや確認書を保管しましょう。営業者や事務所所在地、営業ページなどの記載事項に変更が生じた場合は、変更届・廃止届・新規届出のいずれが必要なのかを確認する必要があります。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第59条・第61条" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出手順｜行政書士が完全解説" },
          ]}
        />
      </section>

      <ConsultButtons lead="Stripchatでの活動が届出の対象になるか、個人と事務所のどちらが届け出るかについて、行政書士がご相談を承ります。" />

      {/* sec6 */}
      <section id="sec6" className="mb-12 scroll-mt-24">
        <h2 className={H2}>6. スタジオ運営者・チャットレディ事務所が注意すべきこと</h2>

        <h3 className={H3}>6-1. スタジオの運営者が届け出る場合</h3>
        <p className={P}>
          複数の出演者が所属する事務所やスタジオが実質的に対象営業を営む場合、法人又は個人事業主としての営業者が届出義務を負います。出演者に個人名義での届出を求めるだけでは、事務所自身の義務を果たしたことにはなりません。
        </p>
        <p className={P}>
          他方、貸室や事務代行のみを提供する事業者が自動的に営業者となるわけでもありません。実際の営業を整理してください。
        </p>
        <RelatedArticles
          articles={[
            { slug: "live-agency-start", title: "ライブ配信事務所の開業手続き｜風営法・届出・注意点まとめ" },
          ]}
        />

        <h3 className={H3}>6-2. 一つの届出で全員・全サイトを扱えるとは限らない</h3>
        <p className={P}>
          警察庁の解釈運用基準によると、映像送信型性風俗特殊営業の届出は営業ごとに行い、インターネット利用型の場合は通常ホームページ単位となります。警視庁もホームページごとの届出として案内しています。
        </p>
        <p className={P}>
          複数サイトで営業している場合や同じサイト内に複数のページがある場合も、営業の一体性や独立性、届出の記載範囲に応じて整理します。
        </p>
        <p className={P}>
          Stripchatで所属者が一人増えるごとに必ず新規届出が必要である、あるいは一度届け出れば何人・何アカウントでも含まれる、といった機械的な判断は避けましょう。具体的なページ構成や営業方法を管轄警察署に示し、届出単位を確認することが重要です。
        </p>
        <p className={P}>
          ただし、所属者個人に営業としての主体性があり、スタジオアカウントではなく個人に割り当てられたURLで対象営業に当たる配信をする場合は、個人ごとに届出が必要です。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
            { href: URL_MPD, label: "警視庁・ホームページごとの届出" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
          ]}
        />

        <h3 className={H3}>6-3. 出演者への説明と契約管理も重要</h3>
        <p className={P}>
          出演者には誰の営業に従事するのか、現在の届出に含まれるのか、独立時に誰が手続きを検討するのかを説明しましょう。
        </p>
        <p className={P}>
          また、出演者の年齢確認と本人確認、自由な意思に基づく同意、個人情報の安全管理、公開停止や契約終了の申出への適切な対応など、関係法令・規約上の義務は別に守らなければなりません。出演や公開を強制してはならず、届出によってこれらの義務が免除されることもありません。
        </p>
        <p className={P}>
          風営法第31条の8では、18歳未満の者を客とすることが禁止されています。出演者の年齢確認とは別に、視聴者についても年少者の利用を防ぐ措置を確認してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の8" },
            { href: URL_FORM32, label: "警視庁・営業の方法（別記様式第32号・PDF）" },
          ]}
        />
      </section>

      {/* sec7 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className={H2}>7. 事務所から独立・移籍する際に風営法上の手続きは必要か</h2>

        <p className={P}>
          事務所所属時には事務所が営業主体であり、本人は出演のみを担っていたものの、退所後に自ら営業を営むようになるケースを考えます。この場合、個人として行う活動が映像送信型性風俗特殊営業に該当すれば、原則として本人が新たに営業開始の届出を行います。
        </p>
        <p className={P}>
          事務所が取得した届出確認書をそのまま本人の営業の証明として利用することはできません。営業者が変わった場合に必要となる手続きは、単なるアカウント名の変更と区別して検討します。
        </p>
        <p className={P}>
          逆に、独立した個人営業を終了して新しい事務所の営業に従事する場合、以前の個人営業について廃止の手続きが必要か確認します。引き続き個人営業も行うなら、その既存届出の対象に現在の活動が含まれているかを確認してください。移籍・独立時には、変更前後の契約と届出の控えを整理して相談するとよいでしょう。
        </p>
        <Figure title="独立・移籍のときに確認する手続き">
          <div className="space-y-3">
            <FlowRow
              title="事務所から独立する場合"
              steps={[
                { icon: "video", label: "事務所の営業に出演のみ" },
                { icon: "contract", label: "退所" },
                { icon: "user", label: "自ら営業を営む" },
              ]}
              result={<StatusLabel tone="need">対象営業に該当すれば、原則として本人が新たに届け出る</StatusLabel>}
            />
            <FlowRow
              title="個人営業をやめて事務所に移る場合"
              steps={[
                { icon: "user", label: "個人で営業" },
                { icon: "contract", label: "個人営業を終了" },
                { icon: "building", label: "新しい事務所の営業に従事" },
              ]}
              result={<StatusLabel tone="case">以前の個人営業について、廃止の手続きが必要か確認</StatusLabel>}
            />
          </div>
        </Figure>
        <p className={P}>
          個人として新たに届出が必要な場合、届出期限はご自身の営業開始予定日の10日前までです。退所日と営業開始日が異なるときも、営業開始予定日から逆算して準備しましょう。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7" },
            { href: URL_RULE, label: "風営法施行規則第58条・第59条" },
          ]}
        />
      </section>

      {/* sec8 */}
      <section id="sec8" className="mb-12 scroll-mt-24">
        <h2 className={H2}>8. すでにStripchatで活動しているが届出をしていない場合</h2>

        <p className={P}>
          届出が必要な営業を無届で営むことは風営法違反となり、罰則の対象となります。「海外サイトだから必要ないと思っていた」「事務所が対応していると思っていた」という事情があっても、届出の要否そのものが当然に変わるわけではありません。
        </p>
        <p className={P}>
          未届の可能性がある場合は対象営業を停止し、営業開始日、契約の内容、営業者、使用しているページ、事務所から受けた説明と既存の届出資料を整理のうえ、管轄警察署に相談してください。後から届出をしても、過去の無届期間がさかのぼって適法になるわけではありません。
        </p>
        <p className={P}>
          実際の開始日を偽ったり、他人の届出番号を使ったりすることも避けるべきです。警察から既に連絡を受けている場合や、具体的な刑事責任の問題が生じている場合には、弁護士への相談も検討してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7・罰則規定" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "video-fuuei-penalty", title: "映像送信型性風俗特殊営業の無届営業は違法？罰則と摘発事例" },
          ]}
        />
      </section>

      {/* sec9 */}
      <section id="sec9" className="mb-12 scroll-mt-24">
        <h2 className={H2}>9. Stripchatの届出にかかる費用はどれくらいか</h2>

        <p className={P}>
          なないろ風営届出サポートでは、映像送信型性風俗特殊営業の届出について、書類作成プランを50,000円（税抜）、書類作成と警察署への提出代理を含むプランを70,000円（税抜）でご案内しています。いずれもURL1件当たりの報酬です。複数のURLがある場合は個別にお見積もりします。
        </p>
        <p className={P}>
          書類作成は全国からご相談いただけます。提出代理は、主たる営業所が関東地方にある場合に限ります。詳しくは、
          <Link href="/#pricing" className="text-violet-700 hover:underline">なないろ風営届出サポートの料金プラン</Link>
          をご覧ください。
        </p>
        <p className={P}>
          公安委員会に納める届出手数料は別途必要です。例えば、
          <Ext href={URL_MIYAGI}>宮城県警察の手続案内</Ext>
          では3,400円とされています。実際の手数料や納付方法は管轄警察署にご確認ください。
        </p>
      </section>

      {/* sec10 */}
      <section id="sec10" className="mb-12 scroll-mt-24">
        <h2 className={H2}>10. Stripchatの風営法届出に関するよくある質問（FAQ）</h2>

        <div className="space-y-4">
          {meta.faqs!.map((f, i) => (
            <div key={f.question} id={`q${i + 1}`} className="bg-white border border-gray-200 rounded-xl p-5 scroll-mt-24">
              <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
                Q{i + 1}. {f.question}
              </h3>
              <Answer>
                <LinkedText text={f.answer} link={FAQ_LINKS[i + 1]} />
              </Answer>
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

      {/* sec11 */}
      <section id="sec11" className="mb-12 scroll-mt-24">
        <h2 className={H2}>11. まとめ</h2>

        <p className={P}>
          Stripchatで活動する際に風営法の届出が必要かどうかは、海外サイトか否かではなく、対象営業に該当するか、誰が実質的な営業者であるかによって判断します。個人が自ら対象営業を営む場合は本人が、事務所が対象営業を営む場合は事務所が届出を行うのが原則です。
        </p>

        <h3 className={H3}>Stripchatの風営法届出についてお悩みの方へ</h3>
        <p className={P}>
          <Link href="/" className="text-violet-700 hover:underline">なないろ風営届出サポート</Link>
          は、Stripchatの届出実績が豊富です。Stripchatを含むプラットフォームを利用する事業者の映像送信型性風俗特殊営業の届出を支援しています。個人営業と事務所所属の違い、既存の届出の範囲、独立・移籍に伴う手続きのご相談も承ります。ご相談から届出まで、経験豊富な2名の行政書士が対応します。
        </p>
        <p className={P}>
          <Link href="/#contact" className="text-violet-700 hover:underline">お問い合わせ</Link>
          の際には、個人で活動しているか事務所に所属しているか、現在の営業開始状況、利用しているサービス、事務所所在地、既存の届出の有無などをお伝えください。本人確認書類や契約書などの機微情報については、必要な範囲と安全な提供方法を確認してからお送りください。
        </p>
      </section>

      {/* 参考資料・出典、情報確認日、注意書き（長いため折りたたみ。内容は初期HTMLに含まれる） */}
      <section className="mb-12">
        <details className="border border-gray-200 rounded-xl p-4 md:p-5">
          <summary className="cursor-pointer font-bold text-gray-900">参考資料・出典</summary>
          <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm leading-relaxed">
            <li><Ext href={URL_LAW}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律」第2条第8項、第31条の7、第31条の8等</Ext></li>
            <li><Ext href={URL_RULE}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律施行規則」第58条〜第61条</Ext></li>
            <li><Ext href={URL_NPA}>警察庁「風俗営業等の規制及び業務の適正化等に関する法律等の解釈運用基準について（通達）」（令和8年7月1日）第7、第18（3・4・7）</Ext></li>
            <li><Ext href={URL_SUPPORT}>Stripchat公式サポートセンター（モデル・スタジオ向け案内）</Ext></li>
            <li><Ext href={URL_MPD}>警視庁「性風俗関連特殊営業、深夜における酒類提供飲食店営業の届出」（映像送信型の必要書類）</Ext></li>
            <li><Ext href={URL_FORM31}>警視庁・営業開始届出書（別記様式第31号・PDF）</Ext></li>
            <li><Ext href={URL_FORM32}>警視庁・営業の方法（別記様式第32号・PDF）</Ext></li>
            <li><Ext href={URL_FORM33}>e-Gov・映像送信型性風俗特殊営業届出確認書（別記様式第33号・PDF）</Ext></li>
            <li><Ext href={URL_MIYAGI}>宮城県警察「映像送信型性風俗特殊営業の届出」</Ext></li>
            <li><Link href="/#pricing" className="text-violet-700 hover:underline">なないろ風営届出サポートの料金プラン</Link></li>
          </ul>
          <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600 leading-relaxed space-y-2">
            <p>情報確認日：2027年1月1日</p>
            <p>※本記事は執筆時点の公開法令・警察の解釈運用基準及び案内に基づく一般的な情報です。掲載例は判断のための想定例です。個別の契約関係や営業の実態、管轄警察署の確認事項に応じて判断してください。</p>
          </div>
        </details>
      </section>

      <RelatedArticles
        articles={[
          { slug: "live-agency-start", title: "ライブ配信事務所の開業手続き｜風営法・届出・注意点まとめ" },
          { slug: "fuei-overseas-server", title: "海外サーバーのアダルトサイトでも届出は必要？" },
          { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出手順｜行政書士が完全解説" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
