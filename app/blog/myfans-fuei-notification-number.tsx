// app/blog/myfans-fuei-notification-number.tsx
import type { ReactNode } from "react";
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import RelatedArticles from "../components/RelatedArticles";
import ConsultButtons from "../components/ConsultButtons";
import { Answer, CardGrid, Figure, FigureTable, KeyPoint } from "../components/ArticleFigures";
import Image from "next/image";
import Link from "next/link";

export const meta: PostMeta = {
  slug: "myfans-fuei-notification-number",
  title: "myfans（マイファンズ）で風営法の届出番号を求められたら？必要な手続きと注意点を行政書士が解説",
  description:
    "myfans（マイファンズ）で風営法の届出番号を求められた方へ。届出確認書の番号の見方、運営会社の番号との違い、映像送信型性風俗特殊営業の届出に必要な書類・費用・期間、未届の場合の対応を行政書士が解説します。",
  keywords: [
    "myfans 届出番号",
    "myfans 風営法 届出",
    "マイファンズ 届出番号",
    "風営法 届出番号",
    "届出確認書 どこ",
    "映像送信型性風俗特殊営業 届出確認書",
  ],
  ogImage: "/myfans_number.png",
  hideLegalReferences: true,
  robots: "index, follow",
  publishedTime: "2026-12-31T00:00:00+09:00",
  modifiedTime: "2026-12-31T00:00:00+09:00",
  isPublished: true,
  cat: "プラットフォーム・個人",
  date: "2026-12-31",
  faqs: [
    {
      question: "myfansに登録しただけで風営法の届出は必要ですか？",
      answer:
        "アカウントを登録しただけで直ちに営業を開始したことになるとは限りません。実際に営む予定の営業が映像送信型性風俗特殊営業に該当する場合は、営業開始前に法定期限を守って届出を行う必要があります。一方、主催者として登録を申し込む場合は、myfans利用規約第2条第5項に基づき、届出済みであることを表明し、保証することになります。",
    },
    {
      question: "少額の副業や写真だけの投稿でも届出は必要ですか？",
      answer:
        "副業、少額の収益、静止画像であることのみを理由に対象外とはいえません。風営法第2条第8項に該当する営業かどうかを判断します。",
    },
    {
      question: "myfansの運営会社が公表している番号を提出できますか？",
      answer:
        "自分の営業の届出番号として使うことはできません。運営会社の届出と個々の営業者に必要な届出は別に考える必要があります。",
    },
    {
      question: "風営法の届出確認書はどこでもらえますか？",
      answer:
        "届出先の公安委員会が交付します。実際の受領方法や交付時期は、届出窓口である管轄警察署へ確認してください。",
    },
    {
      question: "番号の入力欄が見つからない場合はどうすればよいですか？",
      answer:
        "公開されている公式ガイドだけでは、一律の入力画面は確認できません。実際に受け取った通知を確認し、myfans公式サポートへ必要な情報、提出方法、提出期限を問い合わせてください。",
    },
    {
      question: "以前取得した届出確認書を紛失した場合は？",
      answer:
        "風営法施行規則第61条第2項には再交付に関する規定があります。新規届出が必要だと決めつけず、元の届出を取り扱った警察署に再交付の方法を確認しましょう。",
    },
    {
      question: "届出番号を取得すれば、どのようなコンテンツでも配信できますか？",
      answer:
        "いいえ。届出はコンテンツの適法性を包括的に保証するものではありません。関連法令とmyfansの規約を守る必要があります。",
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
const URL_TERMS = "https://myfans.jp/terms/ja";
const URL_GUIDE_FUEI = "https://support.myfans.jp/hc/ja/articles/10140597174287-%E6%98%A0%E5%83%8F%E9%80%81%E4%BF%A1%E5%9E%8B%E6%80%A7%E9%A2%A8%E4%BF%97%E7%89%B9%E6%AE%8A%E5%96%B6%E6%A5%AD%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6";
const URL_GUIDE_RULES = "https://support.myfans.jp/hc/ja/articles/17475800771727-myfans%E3%81%A7%E6%B4%BB%E5%8B%95%E6%99%82%E3%81%AB%E7%A2%BA%E8%AA%8D%E3%81%99%E3%82%8B%E3%81%A8%E8%89%AF%E3%81%84%E7%A6%81%E6%AD%A2%E4%BA%8B%E9%A0%85-%E8%A6%8F%E7%B4%84";
const URL_GUIDE_REGISTER = "https://support.myfans.jp/hc/ja/articles/4406276357519-%E3%82%AF%E3%83%AA%E3%82%A8%E3%82%A4%E3%82%BF%E3%83%BC%E7%99%BB%E9%8C%B2%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6";
const URL_SUPPORT = "https://support.myfans.jp/hc/ja/requests/new";
const URL_GENDER = "https://www.gender.go.jp/policy/no_violence/avjk/houritsu.html";

// FAQ番号 → 回答文中のリンク（label は回答文に含まれる文字列）
const FAQ_LINKS: Record<number, { href: string; label: string }> = {
  1: { href: URL_TERMS, label: "myfans利用規約第2条第5項" },
  5: { href: URL_SUPPORT, label: "myfans公式サポート" },
  6: { href: URL_RULE, label: "風営法施行規則第61条第2項" },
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

// 届出確認書（別記様式第33号）のどこに番号があるかを示す簡略図
function NumberPosition() {
  return (
    <Figure title="届出確認書の番号の位置" note="別記様式第33号をもとに、配置を簡略化したイメージです。">
      <div className="mx-auto max-w-xl text-sm text-gray-700">
        <p className="mb-2 leading-snug">
          別記様式第33号
          <span className="ml-2 inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-700">書式を示す番号</span>
        </p>
        <div className="border border-gray-400 bg-white p-4 md:p-6">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <span className="rounded-full bg-violet-700 px-2.5 py-0.5 text-xs font-bold text-white">確認する番号</span>
            <span className="rounded border-2 border-violet-500 px-3 py-1 text-base font-bold text-gray-900">第　　　号</span>
          </div>
          <p className="my-4 text-center font-bold text-gray-900 leading-snug [word-break:auto-phrase]">映像送信型性風俗特殊営業届出確認書</p>
          <ul className="divide-y divide-gray-200 border-y border-gray-200 text-gray-600">
            <li className="py-2">届出書を提出した年月日</li>
            <li className="py-2">氏名又は名称</li>
            <li className="py-2">広告又は宣伝をする場合に使用する呼称</li>
            <li className="py-2">事務所の所在地</li>
            <li className="py-2">映像伝達用設備を識別するための電話番号等</li>
          </ul>
          <p className="mt-4 text-right">公安委員会　印</p>
        </div>
      </div>
    </Figure>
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
          alt="myfansで風営法の届出番号を求められたら？必要な手続きと注意点を行政書士が解説"
          fill
          sizes="(max-width: 768px) 100vw, 692px"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* 導入文・冒頭の結論 */}
      <p className={P}>
        myfans（マイファンズ）で成人向けコンテンツを配信・販売している方や、これから活動を始める方の中には、「風営法の届出番号が必要と言われた」「運営会社がすでに届出をしているのに、自分でも手続きしなければならないのか」と疑問を持つ方もいらっしゃるのではないでしょうか。
      </p>
      <KeyPoint>
        myfansで「風営法の届出番号」を求められたら、まず通知に記載された書類名を確認してください。届出確認書の番号を求められた場合は、ご自身の営業について交付された
        <Ext href={URL_FORM33}>映像送信型性風俗特殊営業届出確認書（別記様式第33号）</Ext>
        の右上にある「第　号」欄を確認します。
      </KeyPoint>
      <p className={P}>
        myfansで風営法上の映像送信型性風俗特殊営業に該当する営業を自ら営む場合には、クリエイター自身の営業開始届出が必要です。myfans運営会社の届出や、クリエイター登録時の本人確認だけで、自分の届出を済ませたことにはなりません。
      </p>
      <p className={P}>
        風営法上の届出期限は営業開始予定日の10日前までです。また、myfansの利用規約では、主催者として登録を申し込む際に、届出を済ませていることを表明し、保証する旨が定められています。
      </p>
      <Refs
        items={[
          { href: URL_TERMS, label: "myfans利用規約（第2条第5項）" },
          { href: URL_RULE, label: "風営法施行規則第58条・第61条" },
        ]}
      />

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>myfansの主催者登録と風営法上の届出の違い</li>
          <li>届出確認書の番号の見方と、運営会社の番号を使えない理由</li>
          <li>番号や書類の提出を求められたときの対応</li>
          <li>届出先、必要書類、費用と手続きにかかる期間</li>
          <li>すでに活動している場合や他のサイトで届出済みの場合の注意点</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">myfansの主催者登録と風営法の届出はどう関係する？</a></li>
          <li><a href="#sec2" className="hover:underline">myfansで映像送信型性風俗特殊営業の届出が必要になるケース</a></li>
          <li><a href="#sec3" className="hover:underline">myfans運営会社の届出番号を使ってもよいのか</a></li>
          <li><a href="#sec4" className="hover:underline">風営法の届出番号とは？どこを確認すればよい？</a></li>
          <li><a href="#sec5" className="hover:underline">myfansから届出番号や書面の提出を求められた場合の対応</a></li>
          <li><a href="#sec6" className="hover:underline">myfansの風営法届出はどこで行う？必要書類と手続きの概要</a></li>
          <li><a href="#sec7" className="hover:underline">届出番号はいつ取得できる？費用と期間の考え方</a></li>
          <li><a href="#sec8" className="hover:underline">他のファンサイトで取得した届出番号はmyfansでも使用できる？</a></li>
          <li><a href="#sec9" className="hover:underline">すでにmyfansで営業している場合の無届リスク</a></li>
          <li><a href="#sec10" className="hover:underline">届出番号を取得した後も守るべきルール</a></li>
          <li>
            <a href="#sec11" className="hover:underline">myfansの風営法届出に関するよくある質問（FAQ）</a>
            <ul className="mt-1.5 space-y-1 text-sm">
              {meta.faqs!.map((f, i) => (
                <li key={f.question}>
                  <a href={`#q${i + 1}`} className="hover:underline">Q{i + 1}. {f.question}</a>
                </li>
              ))}
            </ul>
          </li>
          <li><a href="#sec12" className="hover:underline">まとめ</a></li>
        </ol>
      </nav>

      {/* sec1 */}
      <section id="sec1" className="mb-12 scroll-mt-24">
        <h2 className={H2}>1. myfansの主催者登録と風営法の届出はどう関係する？</h2>

        <h3 className={H3}>1-1. myfans公式ガイドではクリエイター自身の届出を案内している</h3>
        <p className={P}>
          myfansの公式ガイド「映像送信型性風俗特殊営業について」では、運営会社が映像送信型性風俗特殊営業の届出を行っていることを明らかにしたうえで、成人向けコンテンツを主として取り扱うクリエイターについても、原則として各自で届出をするよう案内しています。2026年10月29日更新の同ガイドは、警視庁の手続案内も参照先として示しています。
        </p>
        <p className={P}>
          さらに、myfansの禁止事項・規約に関する公式ガイドでも、成人向けコンテンツを中心に扱う場合の届出を確認するよう説明されています。
        </p>
        <p className={P}>
          このため、myfansというサービス自体が届出済みであることと、そのサービス上で活動するクリエイターが必要な届出を済ませていることは、別の問題です。運営会社の届出番号をそのまま自分の番号として提出することはできません。
        </p>
        <Refs
          items={[
            { href: URL_GUIDE_FUEI, label: "myfans公式ガイド「映像送信型性風俗特殊営業について」" },
            { href: URL_GUIDE_RULES, label: "myfansで活動時に確認すると良い禁止事項・規約" },
          ]}
        />

        <h3 className={H3}>1-2. 風営法の届出とmyfansのクリエイター登録は別の手続き</h3>
        <p className={P}>
          myfansでは、投稿や売上の引き出しにあたり、クリエイター登録と本人確認が必要と案内されています。これに対し、風営法の届出は、公安委員会への行政上の手続きです。本人確認を済ませても届出義務は免除されず、届出をしてもmyfansの規約や本人確認手続きが免除されるわけではありません。
        </p>
        <p className={P}>
          さらに、myfansの利用規約第1条第5号は、ファンクラブサイトを運営する「主催者」の定義に、映像送信型性風俗特殊営業の届出を行っていることを含めています。第2条第5項では、主催者としての登録申込みに際し、届出済みであることを表明し、保証すると定めています。
        </p>
        <p className={P}>
          風営法上は届出の対象外と考えられる場合も、主催者として登録できるかどうかは、申込みの前にmyfansに確認してください。
        </p>
        <Refs
          items={[
            { href: URL_GUIDE_REGISTER, label: "myfans公式ガイド「クリエイター登録について」" },
            { href: URL_TERMS, label: "myfans利用規約（第1条第5号・第2条第5項）" },
          ]}
        />
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className={H2}>2. myfansで映像送信型性風俗特殊営業の届出が必要になるケース</h2>

        <h3 className={H3}>2-1. 風営法上の判断基準</h3>
        <p className={P}>
          映像送信型性風俗特殊営業は、風俗営業等の規制及び業務の適正化等に関する法律（以下「風営法」といいます。）第2条第8項に規定されています。客の性的好奇心をそそるため、専ら性的な行為を表す場面や衣服を脱いだ人の姿態の映像を、電気通信設備を用いて客に伝達することにより見せる営業が対象です。
        </p>
        <p className={P}>
          利用するサービス名ではなく、実際にどのような内容を、どのような目的で、誰が営業として提供しているかを確認する必要があります。
        </p>
        <p className={P}>
          警察庁の2026年7月1日付けの解釈運用基準では、動画だけでなく静止映像も含めて判断すること、営業の目的や実態を踏まえて判断することが示されています。したがって「ライブ配信ではなく写真の投稿だから不要」「個人のアカウントだから営業ではない」といった理由だけで判断するのは適切ではありません。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />

        <h3 className={H3}>2-2. ケース別に届出の要否を整理</h3>
        <p className={P}>
          以下は、典型的なケースごとの一般的な判断の目安です。個別の営業内容によって結論は変わり得るため、境界事例では管轄警察署への確認が必要です。
        </p>
        <FigureTable
          head={["利用状況","風営法上の届出の考え方"]}
          rows={[
            { icon: "video", label: "成人向け映像を中心に有料提供する", value: "法の定義に該当する場合、原則として必要", tone: "need" },
            { icon: "image", label: "成人向け静止画像を中心に有料提供する", value: "動画でないことだけでは対象外にならない", tone: "case" },
            { icon: "screen", label: "一般向けの作品のみを提供する", value: "風営法第2条第8項の要件に該当しなければ当該届出は不要", tone: "none" },
            { icon: "layers", label: "一般向けと成人向けの内容を併用する", value: "提供内容、料金設定、区分、営業実態を個別に確認", tone: "case" },
            { icon: "user", label: "アカウントを作成しただけで営業していない", value: "アカウント作成だけで直ちに営業開始とは限らない。今後の営業前に確認", tone: "case" },
            { icon: "globe", label: "別の配信サイトで届出済み", value: "myfansでの営業もその届出の対象か、別途手続きが必要か確認", tone: "case" },
          ]}
        />
        <p className={P}>
          少額の収益しか得ていない場合や、会社員が副業として行う場合でも、収入額や雇用形態だけで届出義務がなくなるわけではありません。また、実際に売上が発生していない段階でも、営業の開始状況によっては確認が必要です。
        </p>
        <p className={P}>
          会員募集、販売ページの公開、購入受付などを含め、具体的な営業実態を整理してから判断することが大切です。
        </p>

        <h3 className={H3}>2-3. 一般向けコンテンツと成人向けコンテンツの両方を扱う場合</h3>
        <p className={P}>
          警察庁の解釈運用基準では、ホームページの一部で対象映像を提供する場合、原則としてホームページ全体を通じて「専ら」に当たるかを判断します。ただし、その部分に別料金を設定しているなどの事情があれば、判断の単位が変わることがあります。一般向けの投稿がある場合も、各プランの提供内容や料金設定を整理して確認しましょう。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7の3）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "myfans-ai-content-fuei", title: "myfansでAI生成画像・動画を販売する場合の届出の要否" },
          ]}
        />
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className={H2}>3. myfans運営会社の届出番号を使ってもよいのか</h2>

        <h3 className={H3}>3-1. 届出の主体は実質的に営業を行う者</h3>
        <p className={P}>
          風営法第31条の7第1項は、映像送信型性風俗特殊営業を営もうとする者に対して、事務所所在地を管轄する公安委員会への届出を求めています。
        </p>
        <p className={P}>
          警察庁の解釈運用基準も、届出義務を負うのは実質的にその営業を行う者であるとしています。単にサイトを開設する仕組みや、料金回収の仕組みを提供する事業者が、当然に個々の営業の届出義務者になるわけではありません。
        </p>
        <p className={P}>
          したがって、運営会社が届出済みであっても、クリエイターが自ら営業を営んでいる場合には、運営会社の番号を利用して自分の届出に代えることはできません。自分が行う営業について必要な届出を行ったかどうかを確認してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第1項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          ]}
        />

        <h3 className={H3}>3-2. 事務所や代理店に所属している場合</h3>
        <p className={P}>
          所属契約があるだけで、本人の届出が不要になるとは限りません。運営主体や取引主体、売上の帰属などを整理します。事務所の届出が自分の営業を対象とするものか、届出名義や契約関係を確認し、判断に迷う場合は管轄警察署や専門家に相談しましょう。
        </p>
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className={H2}>4. 風営法の届出番号とは？どこを確認すればよい？</h2>

        <h3 className={H3}>4-1. 届出確認書に記載される番号</h3>
        <p className={P}>
          届出確認書の番号は、書面右上の「第　号」欄に記載されています。左上の「別記様式第33号」は書式を示す番号で、個々の営業に付された番号とは異なります。
        </p>
        <NumberPosition />
        <p className={P}>
          映像送信型性風俗特殊営業では、風営法第31条の7第2項で準用される第31条の2第4項及び風営法施行規則第61条に基づく届出確認書（別記様式第33号）が用いられます。
        </p>
        <p className={P}>
          届出確認書の法定様式には、番号、届出年月日、届出者の氏名又は名称、営業の呼称、事務所所在地、映像伝達用設備を識別する情報などの記載欄があります。
        </p>
        <p className={P}>
          すでに届出を済ませている方は、手元の確認書が、現在の自分の営業に関する書面なのかを確認してください。番号だけでなく、営業者名、営業の呼称、対象URL等が現在の情報と一致しているかどうかも重要です。
        </p>
        <Refs
          items={[
            { href: URL_FORM33, label: "届出確認書の様式（別記様式第33号・PDF）" },
            { href: URL_LAW, label: "風営法第31条の7・第31条の2" },
            { href: URL_RULE, label: "風営法施行規則第61条" },
          ]}
        />

        <h3 className={H3}>4-2. 届出番号とほかの番号は異なる</h3>
        <FigureTable
          head={["番号・情報","意味"]}
          rows={[
            { icon: "file", label: "映像送信型性風俗特殊営業の届出確認書の番号", value: "公安委員会への当該営業の届出に関する番号" },
            { icon: "user", label: "myfansのユーザーID・クリエイターID", value: "プラットフォーム上の利用者識別情報" },
            { icon: "building", label: "myfans運営会社の届出番号", value: "運営会社の営業に関する番号であり、自身の番号ではない" },
            { icon: "yen", label: "税務上の開業届・適格請求書発行事業者の登録番号", value: "税務に関する手続き・登録であり、風営法の届出番号とは別" },
            { icon: "lock", label: "本人確認の認証情報", value: "本人確認の処理に関する情報であり、風営法上の届出ではない" },
          ]}
        />
        <p className={P}>
          警察署に提出する「営業開始届出書」（別記様式第31号）には、受理番号と交付番号の欄があります。届出書の控えにある受理番号を、届出確認書の番号としてそのまま入力しないようにしましょう。どの番号を求められているのか不明なときは、事務局に正式な名称と必要書類を確認してください。
        </p>
        <Refs
          items={[
            { href: URL_FORM31, label: "警視庁・営業開始届出書（別記様式第31号・PDF）" },
          ]}
        />

        <h3 className={H3}>4-3. 届出確認書は「営業許可証」ではない</h3>
        <p className={P}>
          映像送信型性風俗特殊営業は届出制です。確認書は届出の事実を確認する書面で、掲載コンテンツの適法性を包括的に保証するものではありません。
        </p>
      </section>

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className={H2}>5. myfansから届出番号や書面の提出を求められた場合の対応</h2>

        <h3 className={H3}>5-1. まず通知内容と現在の届出状況を確認する</h3>
        <p className={P}>
          myfansの利用規約第12条第4項では、投稿が禁止コンテンツ等に該当するおそれがあると運営会社が判断した場合や、第三者から通報があった場合に、運営会社が主催者に資料の提出を求めることができるとしています。例として挙げられているのは届出書や出演契約書などです。
        </p>
        <p className={P}>
          同条第5項によると、指定期限までに資料を提出しなかった場合などには、コンテンツの削除やファンクラブサイトの提供中止といった措置がとられる可能性があります。
        </p>
        <p className={P}>
          なお、公開されている公式ガイドからは、すべてのクリエイターが一律に番号を入力する画面、提出期限、番号の登録方法や提出後の審査日数までは確認できません。個別に番号の提示を求められている場合は、実際に届いた通知の内容とmyfans公式サポートの案内を確認してください。
        </p>
        <Refs
          items={[
            { href: URL_TERMS, label: "myfans利用規約（第12条第4項・第5項）" },
            { href: URL_GUIDE_REGISTER, label: "myfans公式ガイド「クリエイター登録について」" },
          ]}
        />
        <p className={P}>
          番号の提出を求められても、他人の番号を入力したり、インターネットで見つけた番号を転用したりしてはいけません。また、通知が公式のものかどうか確認せず、住所や氏名が記載された届出確認書の画像を第三者に送ることも避けてください。
        </p>
        <p className={P}>
          最初に確認したいのは、次の事項です。
        </p>
        <ul className="my-6 bg-white border border-gray-200 rounded-xl p-4 md:p-5 space-y-2 text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>要求元はmyfansの正式な運営事務局か</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>求められているものは届出確認書の番号か、書面の画像か、それ以外の情報か</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>提出方法、提出期限、対象アカウントについて案内があるか</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>自分の名義で映像送信型性風俗特殊営業の届出をしたことがあるか</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>届出済みの場合、その確認書に記載された営業と現在のmyfansの活動が一致しているか</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>未届の場合、現在どのような内容を公開し、いつから営業しているか</span>
          </li>
        </ul>
        <p className={P}>
          届出書の控えと届出確認書は別の書類です。通知の文面だけでは提出する書類や入力場所が分からない場合は、
          <Ext href={URL_SUPPORT}>myfans公式サポートのお問い合わせフォーム</Ext>
          で確認してください。
        </p>

        <h3 className={H3}>5-2. 届出済みの方</h3>
        <p className={P}>
          確認書と現在の営業内容を照合し、アカウント名やURL、事務所所在地などの変更があれば、管轄警察署に必要な手続きを確認します。書面の提出には運営事務局が公式に指定した方法を利用し、公開範囲や送信先に不安があれば確認しましょう。書面を事実と異なるように加工してはいけません。
        </p>

        <h3 className={H3}>5-3. 届出をしていない方</h3>
        <p className={P}>
          現在の営業が映像送信型性風俗特殊営業に該当する可能性がある場合には、まず営業開始前か、すでに営業中かを整理してください。営業開始前であれば、法定期限を守れるように届出の準備を進めます。
        </p>
        <p className={P}>
          すでに営業している場合には、届出を要する営業を継続せず、事実関係を整理し、速やかに管轄警察署や専門家に相談することが重要です。後から届出をすれば過去の無届期間が自動的に適法になるわけではありません。虚偽の開始日を記載したり、履歴を隠したりすることなく、正確な状況を説明しましょう。
        </p>
      </section>

      <ConsultButtons lead="myfansでの活動が届出の対象になるか、必要書類や手続きの進め方について、行政書士がご相談を承ります。" />

      {/* sec6 */}
      <section id="sec6" className="mb-12 scroll-mt-24">
        <h2 className={H2}>6. myfansの風営法届出はどこで行う？必要書類と手続きの概要</h2>

        <h3 className={H3}>6-1. 届出先は営業の本拠となる事務所の所在地で決まる</h3>
        <p className={P}>
          届出先は営業の本拠となる事務所所在地を管轄する公安委員会で、通常は管轄警察署の生活安全課等が窓口です。独立した事務所がない場合は営業の本拠がどこにあるかを整理し、管轄警察署に確認してください。myfansの会社所在地やサーバー所在地を基準に全員が同じ警察署へ届け出るわけではありません。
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
          ]}
        />

        <h3 className={H3}>6-2. 主な必要書類</h3>
        <p className={P}>
          警視庁の公開案内には、映像送信型性風俗特殊営業の提出書類として、次のものが掲載されています。
        </p>
        <FigureTable
          head={["書類","確認する内容"]}
          rows={[
            { icon: "file", label: "営業開始届出書（別記様式第31号）", href: URL_FORM31, value: "営業者、事務所所在地、営業の呼称、対象URL等" },
            { icon: "contract", label: "営業の方法（別記様式第32号）", href: URL_FORM32, value: "広告宣伝の方法、18歳未満の利用禁止の表示や利用防止措置等" },
            { icon: "building", label: "事務所の使用権原を示す書類", value: "賃貸借契約書、使用承諾書、建物登記事項証明書等" },
            { icon: "user", label: "住民票の写し（本籍、外国籍の方は国籍等を記載）", value: "個人営業者または法人の役員について、必要な記載事項を確認" },
            { icon: "layers", label: "法人関係書類（法人の場合）", value: "現行定款、登記事項証明書、役員全員の住民票等" },
          ]}
        />
        <p className={P}>
          警察署や事務所の契約形態によって、補足資料や説明を求められる場合があります。住民票については、宮城県警察の案内でもマイナンバーを記載しないものが求められており、「住民票の写し」とは市区町村から交付される証明書であって、手元の書類をコピーしたものではない旨が示されています。
        </p>
        <p className={P}>
          必要書類の名称だけでなく、現在の営業実態を正確に反映していることが重要です。
        </p>
        <Refs
          items={[
            { href: URL_MPD, label: "警視庁・性風俗関連特殊営業の届出" },
            { href: URL_MIYAGI, label: "宮城県警察・映像送信型性風俗特殊営業の届出" },
          ]}
        />

        <h3 className={H3}>6-3. 自宅が賃貸物件の場合の注意点</h3>
        <p className={P}>
          営業目的で事務所を使用できるか、賃貸借契約書を確認してください。
          <Ext href={URL_MIYAGI}>宮城県警察の案内</Ext>
          では、契約書に当該営業の事務所として使用する旨の記載がない場合、使用承諾書も求められています。所有者や賃貸人の権限、転貸借の有無によって必要資料は変わります。契約に反する事業利用や実態のない住所の届出は避けましょう。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-home-office", title: "自宅でも映像送信型性風俗特殊営業の届出はできる？" },
          ]}
        />
      </section>

      {/* sec7 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className={H2}>7. 届出番号はいつ取得できる？費用と期間の考え方</h2>

        <h3 className={H3}>7-1. 営業開始予定日の10日前までに届出が必要</h3>
        <p className={P}>
          風営法施行規則第58条第2項は、映像送信型性風俗特殊営業の営業開始届出書について、営業を始めようとする日の10日前までに提出することを定めています。
        </p>
        <p className={P}>
          したがって、届出書を警察署へ持参した当日から営業できると考えてはいけません。法令上の提出期限と、警察署での届出確認書の交付時期、myfansによる書面確認の時期は別々に管理する必要があります。
        </p>
        <Figure title="別々に管理する3つの時期">
          <CardGrid
            cols={3}
            items={[
              { icon: "file", title: "法令上の提出期限", body: "営業を始めようとする日の10日前まで" },
              { icon: "shield", title: "警察署での届出確認書の交付時期", body: "全国一律に断定することはできません" },
              { icon: "screen", title: "myfansによる書面確認の時期", body: "必要な期限を運営事務局に確認" },
            ]}
          />
        </Figure>
        <p className={P}>
          書類収集、警察署への事前相談、窓口の予約、補正、確認書の受領などに時間がかかることもあります。10日前という期限は最短の準備期間を保証するものではないため、余裕を持って相談してください。
        </p>
        <p className={P}>
          確認書の交付日を全国一律に断定することはできません。番号や書面がいつ必要なのかが分かっている場合には、その期限も含めて事前に窓口と運営事務局に確認することが大切です。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第58条第2項" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-processing-time", title: "映像送信型性風俗特殊営業の届出は何日でできる？" },
          ]}
        />

        <h3 className={H3}>7-2. 警察に支払う手数料と行政書士報酬</h3>
        <p className={P}>
          <Ext href={URL_MIYAGI}>宮城県警察の手続案内</Ext>
          では、映像送信型性風俗特殊営業の届出に関する手数料は3,400円と案内されています。地域や手続の種類によって扱いが異なる可能性があるため、実際の提出先で最新の手数料・納付方法をご確認ください。
        </p>
        <p className={P}>
          行政書士に依頼する場合は、次の費用のうち、どこまでが見積もりに含まれているかを確認しましょう。
        </p>
        <div className="my-10 md:my-12">
          <CardGrid
            items={[
              { icon: "file", title: "届出書類の作成に関する報酬" },
              { icon: "shop", title: "警察署への提出代理を依頼する場合の報酬" },
              { icon: "yen", title: "公的証明書の取得費用や交通費等（該当する場合）" },
              { icon: "shield", title: "警察に納める手数料" },
            ]}
          />
        </div>
        <p className={P}>
          複数の営業について手続きが必要な場合や、事務所の使用関係が複雑な場合は、費用や対応範囲が変わることがあります。
        </p>
        <p className={P}>
          なないろ風営届出サポートでは、URL1件当たり、届出書類の作成プランを50,000円（税抜）、書類作成と警察署への提出代理を含むプランを70,000円（税抜）で案内しています。提出代理プランは関東地方に主たる営業所がある場合に限り、それ以外の地域は書類作成プランで対応しています。警察への手数料は別途必要で、複数URLの場合は個別見積もりです。最新の料金や対応条件は、
          <Link href="/#pricing" className="text-violet-700 hover:underline">当事務所の料金プラン</Link>
          をご確認ください。
        </p>
      </section>

      {/* sec8 */}
      <section id="sec8" className="mb-12 scroll-mt-24">
        <h2 className={H2}>8. 他のファンサイトで取得した届出番号はmyfansでも使用できる？</h2>

        <p className={P}>
          警察庁の解釈運用基準では、届出は営業ごとに行い、インターネット利用型では通常ホームページ単位で取り扱います。別のサイトで自分名義の届出確認書を持っていても、myfansでの営業まで当然に対象になるわけではありません。
        </p>
        <p className={P}>
          同じサービスの複数アカウント、URL変更、新しいサービスへの移行・追加については、営業実態と従前の届出内容を比較し、新規届出か変更届かを確認してください。単に同じ個人が運営するだけで複数の営業を一つの届出にまとめられるとは限りません。一方で、同一アカウント内の料金プランの数だけ機械的に届出が必要となるわけでもありません。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
          ]}
        />
      </section>

      {/* sec9 */}
      <section id="sec9" className="mb-12 scroll-mt-24">
        <h2 className={H2}>9. すでにmyfansで営業している場合の無届リスク</h2>

        <p className={P}>
          必要な営業開始届出を行わずに営業する行為は、
          <Ext href={URL_LAW}>風営法</Ext>
          の罰則の対象となります。ただし、個別の処分や罰則の適用を一律に予測することはできません。
        </p>
        <p className={P}>
          無届の可能性に気づいた場合は、対象となる営業を停止し、活動開始日、公開内容、販売状況を正確に整理して管轄警察署や専門家へ相談しましょう。すでに警察から連絡を受けている場合や刑事責任の具体的な判断が必要な場合は、弁護士への相談も検討してください。
        </p>
        <RelatedArticles
          articles={[
            { slug: "video-fuuei-penalty", title: "映像送信型性風俗特殊営業の無届営業は違法？罰則と摘発事例" },
          ]}
        />
      </section>

      {/* sec10 */}
      <section id="sec10" className="mb-12 scroll-mt-24">
        <h2 className={H2}>10. 届出番号を取得した後も守るべきルール</h2>

        <h3 className={H3}>10-1. 年少者の利用防止とプラットフォーム規約</h3>
        <p className={P}>
          <Ext href={URL_LAW}>風営法第31条の8</Ext>
          は、映像送信型性風俗特殊営業について18歳未満の者を客としてはならないことや、年少者の利用防止に関する措置などを定めています。
        </p>
        <p className={P}>
          myfansが年齢確認を行っていても、クリエイターが自ら遵守すべき法令上の義務まで当然に満たしたことにはなりません。広告や宣伝を含め、実際の営業方法が法令とプラットフォーム規約に沿っているか確認しましょう。
        </p>

        <h3 className={H3}>10-2. 出演者の権利・同意・コンテンツの適法性</h3>
        <p className={P}>
          風営法の届出は、わいせつ物の頒布等に関する刑法の規定、児童ポルノ禁止法、著作権法、肖像権・プライバシーに関する法的責任などを免除するものではありません。
        </p>
        <p className={P}>
          他の出演者がいる場合には、本人確認や年齢の確認、出演・撮影・公開に関する同意、適用される出演契約のルール、公開停止などの要請に対する対応が重要です。AV出演被害防止・救済法の適用がある場合は、契約書の交付や出演者の取消・解除・差止請求など、同法の規律も確認しなければなりません。
        </p>
        <p className={P}>
          myfansの公式ガイドも、共演者を含む投稿では同意や必要書類の準備を求めています。届出番号を取得したことは、第三者の権利を侵害してよいことを意味しません。権利侵害や違法な内容は取り扱わないことが前提です。
        </p>
        <Refs
          items={[
            { href: URL_GENDER, label: "内閣府「AV出演被害防止・救済法の内容」" },
            { href: URL_GUIDE_RULES, label: "myfans公式ガイド・共演者の同意と必要書類" },
          ]}
        />

        <h3 className={H3}>10-3. 届出内容が変わったらそのままにしない</h3>
        <p className={P}>
          事務所の移転、改姓、営業の呼称の変更、営業者の変更、対象URLの変更、営業の廃止などが起きたときは、風営法及び施行規則に基づく変更届や廃止届、新たな営業開始届出の要否を確認しましょう。
        </p>
        <p className={P}>
          特に個人から法人に営業主体が変わる場合は、単に名前を書き換えるだけでは済まないことがあります。現在の届出確認書、変更前後の情報、営業主体を示す資料を整理したうえで相談してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第2項" },
            { href: URL_RULE, label: "風営法施行規則第59条" },
          ]}
        />
      </section>

      {/* sec11 */}
      <section id="sec11" className="mb-12 scroll-mt-24">
        <h2 className={H2}>11. myfansの風営法届出に関するよくある質問（FAQ）</h2>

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

      {/* sec12 */}
      <section id="sec12" className="mb-12 scroll-mt-24">
        <h2 className={H2}>12. まとめ</h2>

        <p className={P}>
          myfansで映像送信型性風俗特殊営業に該当する営業を自ら営む場合には、原則としてクリエイター自身の届出が必要です。運営会社の届出や本人確認とは別の手続きです。法定の届出期限は営業開始予定日の10日前までであり、番号の提出方法が不明な場合はmyfans公式サポートに確認しましょう。
        </p>
        <p className={P}>
          届出確認書の番号を求められたときは、ご自身の営業に対応する書面の右上を確認してください。届出書の控えや確認書の画像を求められた場合は、書類名と送付先を確認したうえで対応しましょう。
        </p>

        <h3 className={H3}>myfansの風営法届出についてお悩みの方へ</h3>
        <p className={P}>
          なないろ風営届出サポートは、myfansの届出実績が豊富です。映像送信型・無店舗型性風俗特殊営業の届出について、経験豊富な2名の行政書士が担当し、必要書類と手続きを整理しサポートしています。
        </p>
        <p className={P}>
          「myfansから届出番号を求められた」「自分の活動が届出対象か判断できない」「以前の届出確認書が現在も使えるか分からない」といった方は、現在の状況をお知らせください。確認書や本人確認書類などは、必要な範囲と適切な送付方法を確認してからご提供ください。初回相談のお申し込みは、
          <Link href="/#contact" className="text-violet-700 hover:underline">当事務所のお問い合わせページ</Link>
          をご覧ください。
        </p>
      </section>

      {/* 参考資料・出典、情報確認日、注意書き（長いため折りたたみ。内容は初期HTMLに含まれる） */}
      <section className="mb-12">
        <details className="border border-gray-200 rounded-xl p-4 md:p-5">
          <summary className="cursor-pointer font-bold text-gray-900">参考資料・出典</summary>
          <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm leading-relaxed">
            <li><Ext href={URL_TERMS}>myfans利用規約（第1条第5号、第2条第5項、第12条第4項・第5項）</Ext></li>
            <li><Ext href={URL_GUIDE_FUEI}>myfans公式ガイド「映像送信型性風俗特殊営業について」（2026年10月29日更新）</Ext></li>
            <li><Ext href={URL_GUIDE_RULES}>myfans公式ガイド「myfansで活動時に確認すると良い禁止事項・規約」</Ext></li>
            <li><Ext href={URL_GUIDE_REGISTER}>myfans公式ガイド「クリエイター登録について」</Ext></li>
            <li><Ext href={URL_SUPPORT}>myfans公式サポート「リクエストを送信」</Ext></li>
            <li><Ext href={URL_LAW}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律」第2条、第31条の7、第31条の8等</Ext></li>
            <li><Ext href={URL_RULE}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律施行規則」第58条〜第61条</Ext></li>
            <li><Ext href={URL_NPA}>警察庁「風俗営業等の規制及び業務の適正化等に関する法律等の解釈運用基準について（通達）」（令和8年7月1日）第7、第18の4</Ext></li>
            <li><Ext href={URL_FORM33}>e-Gov法令検索・施行規則別記様式第33号（届出確認書）</Ext></li>
            <li><Ext href={URL_FORM31}>警視庁・別記様式第31号（映像送信型性風俗特殊営業営業開始届出書）</Ext></li>
            <li><Ext href={URL_FORM32}>警視庁・別記様式第32号（営業の方法）</Ext></li>
            <li><Ext href={URL_MPD}>警視庁「性風俗関連特殊営業、深夜における酒類提供飲食店営業の届出」</Ext></li>
            <li><Ext href={URL_MIYAGI}>宮城県警察「映像送信型性風俗特殊営業の届出」</Ext></li>
            <li><Ext href={URL_GENDER}>内閣府「AV出演被害防止・救済法の内容」</Ext></li>
          </ul>
          <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600 leading-relaxed space-y-2">
            <p>情報確認日：2026年12月31日</p>
            <p>※本記事は執筆時点の公開法令及び公式案内に基づく一般的な情報です。営業形態や管轄ごとに必要な確認事項が異なる場合があります。法改正やプラットフォームの運用変更があった場合は、最新の情報をご確認ください。</p>
          </div>
        </details>
      </section>

      <RelatedArticles
        articles={[
          { slug: "myfans-ai-content-fuei", title: "myfansでAI生成画像・動画を販売する場合の届出要否" },
          { slug: "fuei-processing-time", title: "映像送信型性風俗特殊営業の届出は何日でできる？" },
          { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
