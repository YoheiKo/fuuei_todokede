// app/blog/candfans-fuei-notification.tsx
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
  slug: "candfans-fuei-notification",
  title: "CandFans（キャンドファンズ）で風営法の届出は必要？個人クリエイターが確認すべき法律と手続きを行政書士が解説",
  description:
    "CandFans（キャンドファンズ）の風営法届出は個人でも必要？運営側の届出との違い、月額会員制・単品販売・投げ銭の判断、届出期限、必要書類・費用、未届の場合の対応を行政書士が分かりやすく解説します。",
  keywords: [
    "CandFans 届出",
    "CandFans 風営法",
    "キャンドファンズ 届出",
    "映像送信型性風俗特殊営業",
  ],
  ogImage: "/candfans_fuei.png",
  hideLegalReferences: true,
  robots: "index, follow",
  publishedTime: "2027-01-02T00:00:00+09:00",
  modifiedTime: "2027-01-02T00:00:00+09:00",
  isPublished: true,
  cat: "プラットフォーム・個人",
  date: "2027-01-02",
  faqs: [
    {
      question: "CandFansのクリエイター登録をしただけでも届出は必要ですか？",
      answer:
        "登録だけで対象営業を開始したとは限りません。実際に予定する営業が風営法第2条第8項に該当する場合、営業開始予定日の10日前までに届出が必要です。",
    },
    {
      question: "CandFansが公式に届出番号を公表しているので、自分の届出は不要ですか？",
      answer:
        "公表された番号だけを理由に、個人の届出を省略できるとはいえません。本人が対象営業を実質的に営む場合は、本人の営業の届出が必要です。",
    },
    {
      question: "月額プランではなく単品販売だけでも必要ですか？",
      answer:
        "風営法の定義に該当する営業であれば、単品販売でも届出が必要です。なお、CandFansの公式ヘルプでは、単品販売のみの場合も月額会員制プランの設定が必要と案内されています。月額プランには無料プランもあります。",
    },
    {
      question: "写真のみで動画を公開しない場合は対象外ですか？",
      answer:
        "静止画も風営法上の映像に含まれます。写真だけであることを理由に免除されるわけではなく、内容及び営業実態を踏まえて判断します。",
    },
    {
      question: "無料プランや投げ銭のみであれば届出不要ですか？",
      answer:
        "無料公開や投げ銭という形式だけで結論は出ません。収益の仕組み、営業目的、顧客への映像の提供実態を確認します。",
    },
    {
      question: "他のファンサイトで届出済みならCandFansでも活動できますか？",
      answer:
        "既存の届出がどの営業を対象としているか確認しましょう。新たな独立した営業ページについて届出が必要となる可能性があります。",
    },
    {
      question: "CandFansで届出番号の入力欄が見つからない場合はどうすればよいですか？",
      answer:
        "今回確認した公開ヘルプでは、全員に共通する入力画面や提出期限は確認できませんでした。通知を受けた場合は、CandFansのクリエイター専用窓口へ提出方法をお問い合わせください。入力欄の有無にかかわらず、法令上の届出が必要かを確認しましょう。",
    },
    {
      question: "風営法の届出をしたら、どのような投稿でも可能ですか？",
      answer:
        "いいえ。届出は個々のコンテンツの適法性の保証ではなく、関連法令、出演者保護、著作権、年齢確認、CandFansの利用規約等を別途守る必要があります。",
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
const URL_PENAL = "https://laws.e-gov.go.jp/law/140AC0000000045";
const URL_CHILD = "https://laws.e-gov.go.jp/law/411AC0100000052";
const URL_AV = "https://www.gender.go.jp/policy/no_violence/avjk/houritsu.html";
const URL_CF_NUMBER = "https://candfans.zendesk.com/hc/ja/articles/4417465824665-%E6%98%A0%E5%83%8F%E9%80%81%E4%BF%A1%E5%9E%8B%E6%80%A7%E9%A2%A8%E4%BF%97%E7%89%B9%E6%AE%8A%E5%96%B6%E6%A5%AD%E3%81%AE%E5%8F%96%E5%BE%97%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6";
const URL_CF_SALES = "https://candfans.zendesk.com/hc/ja/articles/4408158888985-%E3%81%A9%E3%82%93%E3%81%AA%E8%B2%A9%E5%A3%B2%E6%A9%9F%E8%83%BD%E3%81%8C%E3%81%82%E3%82%8A%E3%81%BE%E3%81%99%E3%81%8B";
const URL_CF_TERMS = "https://candfans.zendesk.com/hc/ja/articles/4412177277849-%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84-Terms-of-Service";
const URL_CF_START = "https://candfans.zendesk.com/hc/ja/articles/4409349913369-%E3%82%AF%E3%83%AA%E3%82%A8%E3%82%A4%E3%82%BF%E3%83%BC%E7%99%BB%E9%8C%B2%E3%81%AE%E6%89%8B%E9%A0%86-%E3%81%AF%E3%81%98%E3%82%81%E3%81%AB";
const URL_CF_REVIEW = "https://candfans.zendesk.com/hc/ja/articles/16818144436121-%E6%8A%95%E7%A8%BF%E4%BA%8B%E5%89%8D%E5%AF%A9%E6%9F%BB%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6";
const URL_CF_CONTACT = "https://candfans.zendesk.com/hc/ja/articles/47358070053145-%E3%82%AF%E3%83%AA%E3%82%A8%E3%82%A4%E3%82%BF%E3%83%BC%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A0";
const URL_CF_POLICY = "https://candfans.zendesk.com/hc/ja/articles/58151640501273-%E9%81%A9%E6%AD%A3%E5%88%A9%E7%94%A8%E3%83%9D%E3%83%AA%E3%82%B7%E3%83%BC-Acceptable-Use-Policy";

// FAQ番号 → 回答文中のリンク（label は回答文に含まれる文字列）
const FAQ_LINKS: Record<number, { href: string; label: string }> = {
  3: { href: URL_CF_SALES, label: "CandFansの公式ヘルプ" },
  7: { href: URL_CF_CONTACT, label: "CandFansのクリエイター専用窓口" },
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
          alt="CandFansで風営法の届出は必要？個人クリエイターが確認すべき法律と手続きを行政書士が解説"
          fill
          sizes="(max-width: 768px) 100vw, 692px"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* 導入文・冒頭の結論 */}
      <p className={P}>
        CandFans（キャンドファンズ）で写真や動画を公開する際、「個人でも風営法の届出が必要なのか」「運営会社が届出済みなら、自分は手続きしなくてもよいのではないか」と疑問に感じる方もいるのではないでしょうか。
      </p>
      <KeyPoint>
        日本国内でCandFansを利用し、映像送信型性風俗特殊営業に該当する営業を個人クリエイターが自ら営む場合は、原則として本人による営業開始の届出が必要です。CandFansの公式ヘルプには運営側の届出番号が掲載されていますが、それだけで個々のクリエイターの届出義務が免除されるわけではありません。
      </KeyPoint>
      <p className={P}>
        届出の要否は、取り扱うコンテンツ、公開・販売方法、誰の事業として営んでいるかによって判断します。届出が必要な場合は、営業開始予定日の10日前までに営業開始届出書を提出します。
      </p>
      <Refs
        items={[
          { href: URL_CF_NUMBER, label: "CandFans公式ヘルプ・運営側の届出について" },
          { href: URL_LAW, label: "風営法第31条の7" },
          { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          { href: URL_RULE, label: "風営法施行規則第58条" },
        ]}
      />

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>CandFansの運営側と個人クリエイターの届出の違い</li>
          <li>月額会員制・単品販売・投げ銭など、販売形態別の判断の目安</li>
          <li>クリエイター登録や投稿審査と、風営法上の届出期限との関係</li>
          <li>必要書類、費用、他のファンサイトにCandFansを追加する場合の手続き</li>
          <li>すでに活動していて届出をしていない場合の対応</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">CandFansで風営法の届出が必要になるのはどのような場合？</a></li>
          <li><a href="#sec2" className="hover:underline">CandFansが届出済みでも個人の届出は必要？</a></li>
          <li><a href="#sec3" className="hover:underline">CandFansの月額会員制・単品販売・投げ銭で届出の要否は変わる？</a></li>
          <li><a href="#sec4" className="hover:underline">CandFansでの営業開始届出はいつまでに行う？</a></li>
          <li><a href="#sec5" className="hover:underline">CandFansの風営法届出に必要な書類・手続きの流れ</a></li>
          <li><a href="#sec6" className="hover:underline">myfans・Fantiaなどで届出済みの場合、CandFansの追加にも届出は必要？</a></li>
          <li><a href="#sec7" className="hover:underline">CandFansの届出費用と準備期間について</a></li>
          <li><a href="#sec8" className="hover:underline">届出後に守るべき法律・CandFansの利用規約</a></li>
          <li><a href="#sec9" className="hover:underline">既にCandFansで活動しているのに届出をしていない場合</a></li>
          <li>
            <a href="#sec10" className="hover:underline">CandFansの風営法届出に関するよくある質問（FAQ）</a>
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
        <h2 className={H2}>1. CandFansで風営法の届出が必要になるのはどのような場合？</h2>

        <h3 className={H3}>1-1. 風営法上の映像送信型性風俗特殊営業とは</h3>
        <p className={P}>
          風俗営業等の規制及び業務の適正化等に関する法律（以下「風営法」といいます。）第2条第8項は、客の性的好奇心をそそるため、専ら性的な行為を表す場面や衣服を脱いだ人の姿態の映像を、電気通信設備を通じて客に見せる営業を「映像送信型性風俗特殊営業」と定めています。同項で除外される放送等は対象外です。
        </p>
        <p className={P}>
          警察庁の解釈運用基準（2026年7月1日付、第7）では、同項の映像には静止画と動画が含まれ、営業者の目的と実際の営業状況を踏まえて「専ら」という要件を判断することが示されています。
        </p>
        <p className={P}>
          法の定義に該当すれば独自サイトでなくても届出が必要です。一方、一般向けのイラストや日常写真等、法が対象とする映像を営業として提供しない活動は、それだけでは映像送信型性風俗特殊営業に該当しません。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-not-required", title: "映像送信型性風俗特殊営業の届出が不要なケースはある？" },
          ]}
        />

        <h3 className={H3}>1-2. CandFansを使うこと自体が届出義務の発生要件ではない</h3>
        <p className={P}>
          CandFansは、利用者が作成した写真や動画等の公開・販売に利用できるサービスです。
          <Ext href={URL_CF_TERMS}>CandFans利用規約第2条</Ext>
          では、ユーザーが他の利用者のコンテンツを閲覧・購入することや、自らのコンテンツを販売・無料公開することが説明されています。したがって、サービス名ではなく、提供内容や営業の目的に基づいて届出の要否を判断します。
        </p>

        <h3 className={H3}>1-3. 個人・副業・低収益でも一律に免除されない</h3>
        <p className={P}>
          法人を設立していない、会社員の副業である、まだ大きな収益を得ていないなどの事情だけで、法定の届出を免れることはできません。対象営業を実際に営もうとする者が届出義務を負うからです。
        </p>
        <p className={P}>
          対象営業を営むのであれば、売上が一定額に達するまで届出を先延ばしにせず、営業開始前に必要な手続きを行います。
        </p>
        <p className={P}>
          税務署への開業届、確定申告と、警察署を通じた風営法の届出は別の制度です。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-side-business", title: "映像送信型性風俗特殊営業の届出は副業でも必要？" },
          ]}
        />
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className={H2}>2. CandFansが届出済みでも個人の届出は必要？</h2>

        <h3 className={H3}>2-1. 公式ヘルプで運営側の届出番号が公表されている</h3>
        <p className={P}>
          CandFansの公式ヘルプ「映像送信型性風俗特殊営業の取得について」では、サービス側が届出を行った旨と番号が案内されています。
        </p>
        <p className={P}>
          ただし、公式ヘルプに掲載された情報だけでは、個々のクリエイターの営業が運営側の届出に含まれるかどうかまでは確認できません。
        </p>
        <p className={P}>
          運営側が公表した番号を、ご自身の営業の届出番号として使用することはできません。
        </p>
        <Refs
          items={[
            { href: URL_CF_NUMBER, label: "CandFans公式ヘルプ「映像送信型性風俗特殊営業の取得について」" },
          ]}
        />

        <h3 className={H3}>2-2. 風営法は実質的な営業者に届出を求めている</h3>
        <p className={P}>
          風営法第31条の7第1項は、映像送信型性風俗特殊営業を始めようとする営業者に対し、事務所の所在地を管轄する公安委員会に営業の内容等を届け出る義務を課しています。
        </p>
        <p className={P}>
          警察庁の解釈運用基準第18の4では、実質的に営業を営む者が届出義務を負い、単にウェブページの開設や料金回収の代行をする者は一般にその営業者に当たらないと整理されています。
        </p>
        <p className={P}>
          外部サービスを利用していても、クリエイター自身が営業を営むことはあり得ます。契約、売上の帰属、営業方針の決定、顧客への責任等の実態に基づいて誰が営業者か判断します。
        </p>
        <p className={P}>
          所属事務所が営業を営み、自分は出演のみを担う場合は異なる評価となり得ます。事務所の営業実態と届出範囲を確認しましょう。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第1項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          ]}
        />
        <Figure
          title="運営側の届出と、クリエイター本人の届出"
          note="所属事務所が営業を営み、自分は出演のみを担う場合は、異なる評価となり得ます。"
        >
          <div className="space-y-3">
            <FlowRow
              title="CandFansの運営側"
              steps={[
                { icon: "building", label: "サービスを運営" },
                { icon: "file", label: "運営側が届出" },
                { icon: "globe", label: "公式ヘルプで番号を公表" },
              ]}
              result={<StatusLabel tone="none">公表された番号は、自分の営業の届出番号としては使えない</StatusLabel>}
            />
            <FlowRow
              title="クリエイター本人"
              steps={[
                { icon: "user", label: "本人が対象営業を営む" },
                { icon: "file", label: "本人が届け出る" },
              ]}
              result={<StatusLabel tone="need">運営側の届出だけを理由に、本人の届出は省略できない</StatusLabel>}
            />
          </div>
        </Figure>

        <h3 className={H3}>2-3. プラットフォームの手続きと法定届出の違い</h3>
        <p className={P}>
          また、警察庁の解釈運用基準では、映像を保存する設備が国外にある場合でも、日本国内で対象営業を営む者は届出の対象となるとされています。
        </p>
        <p className={P}>
          CandFansの公式ヘルプでは、クリエイター登録の手順として、アカウント登録、本人確認書類の提出・審査、月額プランの登録、売上金の振込先口座の登録を案内しています。投稿も公開前に審査されます。いずれもサービス上の手続きであり、公安委員会への営業開始届出とは異なります。
        </p>
        <Refs
          items={[
            { href: URL_CF_START, label: "CandFans公式ヘルプ「クリエイター登録の手順（はじめに）」" },
            { href: URL_CF_REVIEW, label: "CandFans公式ヘルプ「投稿事前審査について」" },
            { href: URL_CF_TERMS, label: "CandFans利用規約第12条" },
          ]}
        />
        <FigureTable
          head={["手続き・確認内容","目的・注意点"]}
          rows={[
            { icon: "user", label: "CandFansのアカウント登録・本人確認", value: "サービスの規約に基づく利用者・クリエイターの確認。風営法上の届出に代わらない。" },
            { icon: "eye", label: "CandFansの投稿事前審査", value: "プラットフォーム側によるコンテンツの事前確認。審査通過は法令遵守を包括的に保証するものではない。" },
            { icon: "file", label: "風営法上の営業開始届出", value: "法令で定められた対象営業を営む者が、事務所所在地を管轄する公安委員会に行う。" },
            { icon: "yen", label: "税務上の開業届・申告", value: "税務上の手続き。営業開始届出とは別に確認する。" },
          ]}
        />
        <p className={P}>
          今回確認したCandFansの公開ヘルプには、すべてのクリエイターに共通する届出番号の入力欄や提出期限について、具体的な案内は見当たりませんでした。個別に通知を受けた場合は、必要な資料、期限、提出方法を
          <Ext href={URL_CF_CONTACT}>CandFansのクリエイター専用窓口</Ext>
          に確認してください。
        </p>
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className={H2}>3. CandFansの月額会員制・単品販売・投げ銭で届出の要否は変わる？</h2>

        <p className={P}>
          <Ext href={URL_CF_SALES}>CandFansの公式ヘルプ</Ext>
          では、月額会員制、単品販売、投げ銭（チップ）の3つの機能が案内されています。届出の要否は、どの機能を使うかだけでは決まりません。以下は、映像の内容と提供方法を踏まえた一般的な判断の目安です。
        </p>
        <FigureTable
          head={["活動の例（想定）","届出の考え方"]}
          rows={[
            { icon: "users", label: "対象となる映像を月額制で提供する営業", value: "法の定義を満たす場合は届出が必要。会員数の多寡だけで決まらない。" },
            { icon: "video", label: "対象となる映像を単品で販売する営業", value: "月額会員制でなくても対象となり得る。営業の目的や実態を確認する。" },
            { icon: "yen", label: "無料公開の映像に投げ銭が付く活動", value: "閲覧の対価・報酬との関係、営業目的、公開内容等を総合的に判断する。" },
            { icon: "image", label: "一般向けコンテンツだけを配信する活動", value: "風営法第2条第8項の対象となる映像を営業として提供しなければ、その活動については届出不要。" },
            { icon: "layers", label: "一般向け・対象映像の双方を扱う活動", value: "料金区分やセクションの独立性を含めて個別に判断する。" },
          ]}
        />

        <h3 className={H3}>3-1. 月額会員制で提供する場合</h3>
        <p className={P}>
          対象になる映像を見せる目的で会員を募り、継続してコンテンツを提供する営業であれば、法の定義に該当し得ます。会員に限定して公開していることは、届出不要の理由にはなりません。
        </p>
        <p className={P}>
          一般向けの会員制活動から内容を変え、対象映像を扱うプランを新設する場合も注意が必要です。従来の会員制営業に何を追加するのか、別の営業を営むことになるのかを整理し、必要であれば新たな営業の開始前に届出を行います。
        </p>

        <h3 className={H3}>3-2. 単品で動画や画像を販売する場合</h3>
        <p className={P}>
          風営法上、月額課金は届出の要件ではありません。一方、
          <Ext href={URL_CF_SALES}>CandFansの販売機能に関する案内</Ext>
          によると、単品販売のみを利用する場合も月額会員制プランの設定が必要です。月額プランには無料プランもあります。
        </p>
        <p className={P}>
          対象映像を自らの営業として販売し、電気通信設備を通じて顧客に提供する場合は、単品販売という形式だけで対象外にはなりません。また、動画だけでなく静止画も対象となり得ます。
        </p>
        <p className={P}>
          販売回数だけで判断せず、販売ページの内容や顧客の募集状況、営業の継続性などを整理してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7の2）" },
          ]}
        />

        <h3 className={H3}>3-3. 無料公開・投げ銭のみの場合</h3>
        <p className={P}>
          投げ銭はサービスの性質によって、任意の支援金としての側面や、コンテンツを提供する活動による報酬としての側面を持ちます。
          <Ext href={URL_CF_TERMS}>CandFans利用規約第11条</Ext>
          では、投げ銭等に応じた報酬が支払われる場合があることが説明されています。
        </p>
        <p className={P}>
          例えば、無料投稿に任意の投げ銭が付く場合と、有料プランの会員を募るために見本を無料公開する場合では、無料投稿の役割が異なります。閲覧が無料であることや、投げ銭を受け取ったことだけで結論を出さず、収益の仕組みと映像の提供実態を確認しましょう。
        </p>

        <h3 className={H3}>3-4. 一般向けコンテンツと対象になるコンテンツが混在する場合</h3>
        <p className={P}>
          警察庁の解釈運用基準第7では、ホームページを複数の区画に分け、その一部で法が規定する映像を見せる場合、別料金を設定している等の事情がなければ、通常はページ全体で「専ら」に該当するか判断する考え方が示されています。
        </p>
        <p className={P}>
          そのため、一般向けの投稿が多数あり、法の対象となり得る内容の投稿が一部しかないとしても、成人向けの区画が別の料金で用意されるなど、営業としての独立性がある場合は別途評価される可能性があります。
        </p>
        <p className={P}>
          投稿数の比率だけで届出の要否を自己判断しないことが重要です。サービスの形式、営業者の目的、区画ごとの実態、料金体系などを確認し、不明な場合は管轄警察署へ相談してください。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7の3）" },
          ]}
        />
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className={H2}>4. CandFansでの営業開始届出はいつまでに行う？</h2>

        <h3 className={H3}>4-1. 登録日と営業開始日は同じとは限らない</h3>
        <p className={P}>
          CandFansの利用登録を済ませたことが、直ちに映像送信型性風俗特殊営業の開始を意味するとは限りません。対象となる営業を実際に始めた時点が問題になるため、公開・販売・会員募集などの状況を確認します。
        </p>
        <p className={P}>
          一方、収益を最初に受け取った日だけを営業開始日とみなすことも適切ではありません。例えば既に顧客に対象映像を提供しているのに、売上を引き出していないことを理由に営業を開始していないとはいえません。
        </p>

        <h3 className={H3}>4-2. 営業開始予定日の10日前までに届出を行う</h3>
        <p className={P}>
          風営法施行規則第58条第2項により、映像送信型性風俗特殊営業の営業開始届出書は、当該営業の開始予定日の10日前までに提出しなければなりません。
        </p>
        <p className={P}>
          これは、登録から10日以内に届け出ればよいという制度ではありません。また、確認書が必ず届出の10日後に交付される、書類を出したその日から無条件で活動できる、という意味でもありません。
        </p>
        <p className={P}>
          開始予定日から逆算して必要資料を準備し、警察署の受付日、必要な場合の補正なども考慮してください。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第58条第2項" },
          ]}
        />
        <Figure title="届出期限の基準になるのは「営業開始予定日」">
          <div className="space-y-3">
            <FlowRow
              title="届出期限"
              steps={[
                { icon: "file", label: "開始予定日の10日前までに届出書を提出" },
                { icon: "shop", label: "営業開始予定日" },
              ]}
            />
            <p className="pt-3 text-center font-bold text-gray-900">次の日・期間とは別に管理する</p>
            <CardGrid
              cols={3}
              items={[
                { icon: "user", title: "CandFansの登録日", body: "登録から10日以内という意味ではない" },
                { icon: "eye", title: "投稿の事前審査", body: "審査の状況だけで営業開始の有無は決まらない" },
                { icon: "yen", title: "最初の収益の受取日", body: "この日だけを営業開始日とみなさない" },
              ]}
            />
          </div>
        </Figure>

        <h3 className={H3}>4-3. 投稿の事前審査と法定期限は別に管理する</h3>
        <p className={P}>
          <Ext href={URL_CF_REVIEW}>CandFansの公式ヘルプ</Ext>
          では、コンテンツの事前確認があり、審査が完了するまで非公開になる旨が案内されています。
        </p>
        <p className={P}>
          審査中や予約状態の表示だけで法令上の営業開始の有無は決まりません。公開・会員募集の実態、関連ページでの営業なども確認してください。
        </p>
        <p className={P}>
          非公開の準備段階で届出用の資料が不足する場合は、営業を先行させず警察署に確認方法を相談しましょう。
        </p>
      </section>

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className={H2}>5. CandFansの風営法届出に必要な書類・手続きの流れ</h2>

        <Figure title="届出の流れ">
          <Steps
            items={[
              { title: "営業者・営業の内容・URLを確定" },
              { title: "営業の本拠となる事務所を決定" },
              { title: "法定様式と添付書類を準備" },
              { title: "管轄警察署に提出し、確認書を受領", body: "提出は営業開始予定日の10日前まで" },
            ]}
          />
        </Figure>

        <h3 className={H3}>STEP 1：営業者・営業の内容・URLを確定する</h3>
        <p className={P}>
          どの個人又は法人が営業を営むのか、営業の呼称、利用するプラットフォーム、営業ページ、取扱内容、料金体系、事務所所在地を整理します。
        </p>
        <p className={P}>
          風営法第31条の7第1項では、営業者の情報、営業を示す呼称、事務所所在地、営業を識別する電気通信設備に関する情報などが届出事項とされています。法令上該当する場合は、自動公衆送信装置の設置者に関する情報も必要です。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第1項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          ]}
        />

        <h3 className={H3}>STEP 2：営業の本拠となる事務所を決定する</h3>
        <p className={P}>
          届出は事務所所在地を管轄する公安委員会に行います。実務上の提出窓口は通常、当該地域を管轄する警察署です。CandFansの運営拠点やサーバーの所在地を基準に提出するわけではありません。
        </p>
        <p className={P}>
          自宅で契約管理や経理等を行う個人の場合、その自宅が事務所として使用可能か確認しましょう。賃貸物件では、賃貸借契約や管理規約で事業利用が認められているか、所有者等から承諾を得る必要があるかを検討します。
        </p>
        <p className={P}>
          住所を公開したくないという理由だけで、実際に営業の本拠として利用していない住所を届出に使用するのは適切ではありません。事務所として説明できる実態と使用権原を確保してから届出を準備する必要があります。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-police-jurisdiction", title: "映像送信型性風俗特殊営業の届出はどの警察署に出す？" },
            { slug: "fuei-home-office", title: "自宅でも映像送信型性風俗特殊営業の届出はできる？" },
          ]}
        />

        <h3 className={H3}>STEP 3：法定様式と添付書類を準備する</h3>
        <p className={P}>
          警視庁の公式案内では、映像送信型性風俗特殊営業の届出について、以下の書類が示されています。
        </p>
        <FigureTable
          head={["書類","確認事項"]}
          rows={[
            { icon: "file", label: "営業開始届出書（別記様式第31号）", href: URL_FORM31, value: "営業者情報、営業の呼称、事務所所在地、営業ページを識別する情報等を事実に沿って記載する。" },
            { icon: "contract", label: "営業の方法を記載した書類（別記様式第32号）", href: URL_FORM32, value: "広告宣伝の方法、18歳未満の利用禁止を明示する方法、18歳未満の者を客としないための措置を記載する。" },
            { icon: "building", label: "事務所の使用権原を疎明する資料", value: "使用承諾書、賃貸借契約書の写し、建物の登記事項証明書などから、物件の状況に応じて準備する。" },
            { icon: "user", label: "住民票の写し", value: "個人の営業者について用意する。警視庁の案内では本籍（外国人の場合は国籍）記載のもの。" },
            { icon: "layers", label: "法人関係書類（法人の場合）", value: "定款、法人登記事項証明書、役員全員の住民票等が必要となる。" },
          ]}
        />
        <p className={P}>
          物件や営業形態、地域により追加資料が求められる場合があるため、管轄警察署に確認しましょう。
        </p>
        <Refs
          items={[
            { href: URL_MPD, label: "警視庁・性風俗関連特殊営業の届出（映像送信型）" },
          ]}
        />

        <h3 className={H3}>STEP 4：管轄警察署に提出し、届出確認書を受け取る</h3>
        <p className={P}>
          営業開始予定日の10日前までに、届出書と必要な添付書類を管轄の窓口へ提出します。警察庁の解釈運用基準では、法定の添付書類を付けずに届出書を提出しても、届出義務を履行したとは認められないとされています。
        </p>
        <p className={P}>
          届出確認書は公安委員会から交付されます。交付時期は管轄警察署に確認し、届出書の控えとともに保管しましょう。風営法施行規則第61条には様式・再交付の規定があります。
        </p>
        <p className={P}>
          届出確認書は届出を確認する文書であり、個々の投稿の適法性を保証する許可証ではありません。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第58条・第61条" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の7）" },
            { href: URL_FORM33, label: "e-Gov・届出確認書（別記様式第33号・PDF）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出手順" },
          ]}
        />
      </section>

      <ConsultButtons lead="CandFansでの活動が届出の対象になるか、必要書類や手続きの進め方について、行政書士がご相談を承ります。" />

      {/* sec6 */}
      <section id="sec6" className="mb-12 scroll-mt-24">
        <h2 className={H2}>6. myfans・Fantiaなどで届出済みの場合、CandFansの追加にも届出は必要？</h2>

        <p className={P}>
          警察庁の解釈運用基準第18の4によると、映像送信型の届出は営業ごとに行い、インターネット利用型では通常ホームページ単位で整理されます。警視庁の手続案内もこれをホームページごとの届出として示しています。
        </p>
        <p className={P}>
          既存の届出が他サービスの営業のみを対象としているなら、CandFansの営業が自動的に含まれるとはいえません。営業者・事務所・活動名が同じでも、別個の営業を追加するなら新たな届出が必要になる可能性があります。
        </p>
        <p className={P}>
          他方、同じ営業ページの呼称やURLが変更される場合などは、既に届け出た営業との連続性や変更事項を確認し、変更届・新規届出等のどの手続きが必要か判断します。URLの数のみで一律に結論を出すのではなく、現在の届出書の控えと追加予定のページを照合してください。
        </p>
        <Figure
          title="CandFansを追加・変更するときの考え方"
          note="URLの数だけで一律に決まるものではありません。現在の届出書の控えと、追加予定のページを照合してください。"
        >
          <div className="space-y-3">
            <FlowRow
              title="別個の営業としてCandFansを追加する"
              steps={[
                { icon: "file", label: "他サービスの営業で届出済み" },
                { icon: "screen", label: "CandFansの営業を追加" },
              ]}
              result={<StatusLabel tone="case">新たな届出が必要になる可能性がある</StatusLabel>}
            />
            <FlowRow
              title="同じ営業ページの呼称やURLを変更する"
              steps={[
                { icon: "file", label: "届出済みの営業" },
                { icon: "screen", label: "呼称・URLを変更" },
              ]}
              result={<StatusLabel tone="case">変更届・新規届出等のどれが必要かを確認</StatusLabel>}
            />
          </div>
        </Figure>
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
      </section>

      {/* sec7 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className={H2}>7. CandFansの届出費用と準備期間について</h2>

        <p className={P}>
          届出にかかる費用には、届出手数料、証明書等の取得費、行政書士に依頼する場合の報酬などがあります。
          <Ext href={URL_MIYAGI}>宮城県警察の案内</Ext>
          では届出手数料は3,400円です。実際の納付額と納付方法は、管轄警察署で確認してください。
        </p>
        <p className={P}>
          <Link href="/#pricing" className="text-violet-700 hover:underline">なないろ風営届出サポートの料金プラン</Link>
          では、書類作成プランを50,000円（税抜）、書類作成と警察署への提出代理を含むプランを70,000円（税抜）でご案内しています。いずれもURL1件当たりの報酬で、警察署への届出手数料等は別途必要です。複数のURLがある場合は個別にお見積もりします。
        </p>
        <p className={P}>
          書類作成は全国からご相談いただけます。提出代理は、主たる営業所が関東地方にある場合に限ります。
        </p>
        <p className={P}>
          準備にかかる日数は、物件の使用承諾や証明書の取得状況によって異なります。営業開始予定日の10日前までに提出できるよう、余裕を持って準備しましょう。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-processing-time", title: "映像送信型性風俗特殊営業の届出は何日でできる？" },
          ]}
        />
      </section>

      {/* sec8 */}
      <section id="sec8" className="mb-12 scroll-mt-24">
        <h2 className={H2}>8. 届出後に守るべき法律・CandFansの利用規約</h2>

        <h3 className={H3}>8-1. 年齢確認と未成年者の保護</h3>
        <p className={P}>
          風営法第31条の8では映像送信型性風俗特殊営業に関し、18歳未満の者を顧客とすることの禁止や年少者の利用防止等について定めています。CandFansの利用規約でも18歳未満の利用が禁止されています。
        </p>
        <p className={P}>
          プラットフォーム側の年齢確認だけでクリエイターの全ての法的義務が満たされたと考えることはできません。年少者に関する規制、広告宣伝、本人確認、関連する都道府県条例等、実際の営業に適用されるルールを確認してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の8" },
            { href: URL_CF_TERMS, label: "CandFans利用規約第1条第3項" },
          ]}
        />
        <p className={P}>
          また、
          <Ext href={URL_CF_POLICY}>CandFansの適正利用ポリシー</Ext>
          では、18歳未満の者が関わる露骨なコンテンツや同意のない性的画像の共有などを禁止しています。該当するコンテンツを取り扱ってはならず、出演や公開に関して本人の自由な意思と安全を尊重することが不可欠です。
        </p>

        <h3 className={H3}>8-2. 出演者の同意・著作権・AV出演被害防止・救済法</h3>
        <p className={P}>
          第三者が出演する場合、撮影への同意だけで公開・販売への同意が得られたとは限りません。誰がどのような条件で撮影・公開・利用を承諾したかを確認し、関係する著作権、肖像権、プライバシーを侵害しないよう注意してください。
        </p>
        <p className={P}>
          <Ext href={URL_AV}>AV出演被害防止・救済法</Ext>
          の対象となる場合には、出演契約や書面交付、説明義務、撮影・公表時期の制限、出演者による契約の解除・取消しや差止めなど、同法の規律にも従う必要があります。事務所やプラットフォームの規約に同意したことが、これらの法的義務を代替するわけではありません。
        </p>
        <p className={P}>
          風営法上の届出とは別に、
          <Ext href={URL_PENAL}>刑法第175条</Ext>
          のわいせつ物頒布等に関する規制や
          <Ext href={URL_CHILD}>児童ポルノ禁止法</Ext>
          なども適用され得ます。届出済みであっても違法な内容、他者の権利を侵害する内容を公開できるものではありません。具体的な刑事責任や紛争は弁護士に相談しましょう。
        </p>

        <h3 className={H3}>8-3. 営業内容の変更や終了時にも確認する</h3>
        <p className={P}>
          営業に使用する呼称、事務所所在地、営業ページ等を変更した場合や、営業を廃止する場合は、法令上必要な変更・廃止等の届出を確認します。
        </p>
        <p className={P}>
          引っ越し、法人化、ページ移行などでは従前の営業との関係を整理します。サイトの設定変更だけで法定手続きが完了するわけではありません。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第2項" },
            { href: URL_RULE, label: "風営法施行規則第59条" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "after-fuei-notification", title: "映像送信型性風俗特殊営業の届出後にやるべきこと" },
          ]}
        />
      </section>

      {/* sec9 */}
      <section id="sec9" className="mb-12 scroll-mt-24">
        <h2 className={H2}>9. 既にCandFansで活動しているのに届出をしていない場合</h2>

        <p className={P}>
          風営法上の届出が必要な営業を無届で営むと、罰則の対象となります。
        </p>
        <p className={P}>
          未届の可能性に気づいた場合には対象営業を停止し、開始時期、公開内容、報酬の状況、事務所所在地、契約関係、既存の届出の有無を正確に整理してから、管轄警察署に相談することが重要です。
        </p>
        <p className={P}>
          届出を後から行えば、過去の無届状態まで適法になるということではありません。実際の開始日を偽って記載したり、運営会社の番号を本人の番号として使ったりしてはいけません。既に警察から連絡を受けている場合など、刑事責任に関する判断が必要なときは弁護士への相談を検討してください。
        </p>
        <p className={P}>
          配信をいったん止めた後に整理する記録や相談先は、
          <Link href="/blog/fuei-notification-after-start" className="text-violet-700 hover:underline">配信開始後に風営法の届出が必要だと気づいたときの対応</Link>
          で解説しています。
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

      {/* sec10 */}
      <section id="sec10" className="mb-12 scroll-mt-24">
        <h2 className={H2}>10. CandFansの風営法届出に関するよくある質問（FAQ）</h2>

        <div className="space-y-4">
          {meta.faqs!.map((f, i) => (
            <div key={f.question} id={`q${i + 1}`} className="bg-white border border-gray-200 rounded-xl p-5 scroll-mt-24">
              <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
                Q{i + 1}. {f.question}
              </h3>
              <Answer>
                <LinkedText text={f.answer} link={FAQ_LINKS[i + 1]} />
              </Answer>
            </div>
          ))}
        </div>
      </section>

      {/* sec11 */}
      <section id="sec11" className="mb-12 scroll-mt-24">
        <h2 className={H2}>11. まとめ</h2>

        <p className={P}>
          CandFansで風営法の届出が必要かどうかは、運営会社が届出済みかという形式だけではなく、クリエイター自身が法律の定義に該当する営業を実質的に営んでいるかで判断します。
        </p>
        <p className={P}>
          月額制、単品販売、投げ銭などの形態にかかわらず、営業内容と運営実態を確認することが重要です。対象営業を始める場合は、営業開始予定日の10日前までに適切な届出が必要です。既存の営業や別のサイトとの関係、事務所の資料も確認しておきましょう。
        </p>

        <h3 className={H3}>CandFansの届出についてお悩みの方へ</h3>
        <p className={P}>
          <Link href="/" className="text-violet-700 hover:underline">なないろ風営届出サポート</Link>
          は、CandFansの届出実績が豊富です。CandFansを含む各種プラットフォームで行う映像送信型性風俗特殊営業の届出を支援しています。ご相談から届出まで、経験豊富な2名の行政書士が対応します。
        </p>
        <p className={P}>
          個人で活動を検討している方、プランの追加や他サイトからの移行を予定している方、既存の届出が現在の営業に対応しているか不明な方は、営業内容や事務所所在地、利用するページ、予定時期を整理したうえで
          <Link href="/#contact" className="text-violet-700 hover:underline">お問い合わせ</Link>
          ください。必要書類や手続き、提出時期についてご案内します。
        </p>
        <p className={P}>
          本人確認書類や契約書などの機微な情報を送る場合は、必要な範囲と安全な提供方法を事前にご確認ください。
        </p>
      </section>

      {/* 参考資料・出典、情報確認日、注意書き（長いため折りたたみ。内容は初期HTMLに含まれる） */}
      <section className="mb-12">
        <details className="border border-gray-200 rounded-xl p-4 md:p-5">
          <summary className="cursor-pointer font-bold text-gray-900">参考資料・出典</summary>
          <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm leading-relaxed">
            <li><Ext href={URL_CF_NUMBER}>CandFans公式ヘルプ「映像送信型性風俗特殊営業の取得について」</Ext></li>
            <li><Ext href={URL_CF_SALES}>CandFans公式ヘルプ「どんな販売機能がありますか？」</Ext></li>
            <li><Ext href={URL_CF_TERMS}>CandFans「利用規約（Terms of Service）」第1条、第2条、第11条、第12条等</Ext></li>
            <li><Ext href={URL_CF_START}>CandFans公式ヘルプ「クリエイター登録の手順（はじめに）」</Ext></li>
            <li><Ext href={URL_CF_REVIEW}>CandFans公式ヘルプ「投稿事前審査について」</Ext></li>
            <li><Ext href={URL_CF_CONTACT}>CandFans公式ヘルプ「クリエイター問い合わせフォーム」</Ext></li>
            <li><Ext href={URL_CF_POLICY}>CandFans「適正利用ポリシー（Acceptable Use Policy）」</Ext></li>
            <li><Ext href={URL_LAW}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律」第2条第8項、第31条の7、第31条の8等</Ext></li>
            <li><Ext href={URL_NPA}>警察庁「風俗営業等の規制及び業務の適正化等に関する法律等の解釈運用基準について（通達）」（令和8年7月1日）第7、第18（3・4・7）</Ext></li>
            <li><Ext href={URL_RULE}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律施行規則」第58条、第59条、第61条</Ext></li>
            <li><Ext href={URL_MPD}>警視庁「性風俗関連特殊営業、深夜における酒類提供飲食店営業の届出」</Ext></li>
            <li><Ext href={URL_FORM31}>警視庁・営業開始届出書（別記様式第31号・PDF）</Ext></li>
            <li><Ext href={URL_FORM32}>警視庁・営業の方法（別記様式第32号・PDF）</Ext></li>
            <li><Ext href={URL_FORM33}>e-Gov・届出確認書（別記様式第33号・PDF）</Ext></li>
            <li><Ext href={URL_MIYAGI}>宮城県警察「映像送信型性風俗特殊営業の届出」</Ext></li>
            <li><Link href="/#pricing" className="text-violet-700 hover:underline">なないろ風営届出サポートの料金プラン</Link></li>
            <li><Ext href={URL_AV}>内閣府男女共同参画局「AV出演被害防止・救済法の内容」</Ext></li>
          </ul>
          <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600 leading-relaxed space-y-2">
            <p>情報確認日：2027年1月2日</p>
            <p>※本記事は情報確認日時点の公開法令、警察の解釈運用基準及びCandFansの公開案内に基づく一般的な情報です。掲載例は判断のための想定例です。法令・規約の変更や個別事情、管轄警察署の確認事項に応じて最新情報を確認してください。</p>
          </div>
        </details>
      </section>

      <RelatedArticles
        articles={[
          { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
          { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出手順｜行政書士が完全解説" },
          { slug: "after-fuei-notification", title: "映像送信型性風俗特殊営業の届出後にやるべきこと【営業開始チェックリスト】" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
