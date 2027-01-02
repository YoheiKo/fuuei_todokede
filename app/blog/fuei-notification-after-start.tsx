// app/blog/fuei-notification-after-start.tsx
import type { ReactNode } from "react";
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import RelatedArticles from "../components/RelatedArticles";
import ConsultButtons from "../components/ConsultButtons";
import { Answer, CardGrid, Figure, FigureTable, KeyPoint, Steps } from "../components/ArticleFigures";
import Image from "next/image";
import Link from "next/link";

export const meta: PostMeta = {
  slug: "fuei-notification-after-start",
  title: "風営法の届出は配信開始後でもできる？無届営業に気づいたときの対応を行政書士が解説",
  description:
    "風営法の届出は配信開始後でもできる？映像送信型性風俗特殊営業の無届営業に気づいた場合に、配信・販売を止めてから再開するまでの5つのステップ、相談先、罰則、必要書類と費用を行政書士が解説します。",
  keywords: [
    "風営法 届出 後から",
    "配信開始後 届出",
    "風営法 届出 忘れた",
    "映像送信型 無届営業",
  ],
  ogImage: "/fuei_after_start.png",
  hideLegalReferences: true,
  robots: "index, follow",
  publishedTime: "2027-01-02T00:00:00+09:00",
  modifiedTime: "2027-01-02T00:00:00+09:00",
  isPublished: true,
  cat: "届出手続き",
  date: "2027-01-02",
  faqs: [
    {
      question: "もう数か月配信しています。今からでも届出の相談はできますか？",
      answer:
        "今後の営業に向けた届出について相談することはできます。ただし、過去の無届営業はさかのぼって適法になりません。対象営業を停止し、活動経緯を整理したうえで、過去の刑事責任については弁護士へ、届出手続きについては所轄警察署や行政書士へ相談しましょう。",
    },
    {
      question: "まだ収益が振り込まれていなければ無届営業ではありませんか？",
      answer:
        "振込の有無だけで判断することはできません。法令の対象になる営業を実際に開始していたかが重要です。公開状況、販売や会員募集の開始時期、収益の仕組み等を確認する必要があります。",
    },
    {
      question: "届出が必要だと知らなかった場合も罰則の対象になりますか？",
      answer:
        "法律を知らなかったことだけで処罰を免れるとは限りません。対象営業への該当性、実際の営業主体等も問題になります。個別の刑事責任については弁護士に確認してください。",
    },
    {
      question: "いま配信していないので、届出はしなくてよいですか？",
      answer:
        "新規配信を休んでいても、過去の動画の販売や会員への提供が続いている場合があります。対象営業を完全に終了し、再開する予定がない場合は、今後の営業開始を届け出る場合とは事情が異なります。過去の活動記録は保管し、必要な対応を相談してください。",
    },
    {
      question: "届出番号を持っている事務所に所属すれば、過去の活動も問題なくなりますか？",
      answer:
        "後から事務所に所属しても、過去の無届営業が適法になるわけではありません。過去の営業に関する責任と将来の活動の営業主体は別の問題です。所属先が今後の営業について適法な届出をしているか、誰が実際に営業をするのかなども確認してください。",
    },
    {
      question: "警察署に届出を出した日に再開できますか？",
      answer:
        "新たに営業開始の届出が必要な場合、提出した当日の再開を前提にはできません。営業開始予定日の10日前までに届け出る必要があります。過去の経緯も含めて所轄警察署に相談し、再開予定日を確認しましょう。",
    },
    {
      question: "以前は別のサイトで届出をしていました。今回もその番号を使えますか？",
      answer:
        "既存の届出が対象とする営業と、今回の営業の関係を確認する必要があります。新たな独立した営業に該当する場合は別の届出が必要となり得ます。既存の書類を持って所轄警察署に確認しましょう。",
    },
    {
      question: "すでに警察から連絡が来ています。行政書士に相談すればよいですか？",
      answer:
        "事情聴取や刑事事件への対応については、弁護士に相談してください。行政書士は今後の届出書類の作成や提出手続きを支援しますが、依頼によって捜査や処分を免れることが保証されるわけではありません。",
    },
  ],
};

const URL_LAW = "https://laws.e-gov.go.jp/law/323AC0000000122";
const URL_RULE = "https://laws.e-gov.go.jp/law/360M50400000001/";
const URL_FORM33 = "https://laws.e-gov.go.jp/data/Rule/360M50400000001/626405_1/pict/2FH00000024182.pdf";
const URL_NPA = "https://www.npa.go.jp/laws/notification/seian/hoan/hoantsutatu2/R080701kaisiyaku.pdf";
const URL_NPA_2025 = "https://www.npa.go.jp/bureau/safetylife/hoan/hostclubto/070528huueihougaiyou.pdf";
const URL_MPD = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/todokede.html";
const URL_FORM31 = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/style/style2.files/style31.pdf";
const URL_FORM31_EX = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/style/style2.files/style31e.pdf";
const URL_FORM32 = "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/style/style2.files/style32.pdf";
const URL_MIYAGI = "https://www.police.pref.miyagi.jp/seian/kyoninka/fuuzokumenyu/eizosfzk.html";
const URL_PENAL = "https://laws.e-gov.go.jp/law/140AC0000000045";
const URL_GYOTE = "https://laws.e-gov.go.jp/law/405AC0000000088";
const URL_MOJ = "https://www.moj.go.jp/kyousei1/kyousei05_00164.html";
const URL_AV = "https://www.gender.go.jp/policy/no_violence/avjk/houritsu.html";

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
          alt="風営法の届出は配信開始後でもできる？無届営業に気づいたときの対応を行政書士が解説"
          fill
          sizes="(max-width: 768px) 100vw, 692px"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* 導入文・冒頭の結論 */}
      <p className={P}>
        「配信を始めて数か月たつけれど、今からでも風営法の届出はできるのか」「すぐに配信をやめるべきか」
      </p>
      <p className={P}>
        myfans、Stripchat、CandFansなどで配信や販売を始めた後に、届出が必要だったかもしれないと気づく方もいらっしゃるのではないでしょうか。
      </p>
      <KeyPoint>
        すでに配信を始めていても、今後の営業に向けて届出の手続きを所轄警察署に相談することはできます。ただし、後から届け出ても、過去の無届営業がさかのぼって適法になるわけではありません。映像送信型性風俗特殊営業に該当する場合、営業開始届出書の提出期限は営業開始予定日の10日前までです。
      </KeyPoint>
      <p className={P}>
        無届営業の可能性がある場合は、対象となる配信や販売をいったん止め、活動の記録を保管しましょう。過去の刑事責任や捜査への対応は弁護士に、今後の届出手続きは所轄警察署や行政書士に相談してください。具体的な手順は
        <a href="#sec4" className="text-violet-700 hover:underline">第4章</a>
        で説明します。
      </p>
      <p className={P}>
        この記事では、映像送信型性風俗特殊営業を中心に、無届に気づいた直後の対応と、適法な再開までの手続きを解説します。風俗営業の許可や無店舗型性風俗特殊営業には別の規定があります。
      </p>
      <Refs
        items={[
          { href: URL_LAW, label: "風営法第31条の7第1項" },
          { href: URL_RULE, label: "風営法施行規則第58条第2項" },
        ]}
      />

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>配信開始後でも届出の相談ができるか、過去の無届期間はどう扱われるか</li>
          <li>配信内容や営業主体、営業開始時期を確認するポイントと6つの想定事例</li>
          <li>配信・販売の停止から再開までの5つのステップ</li>
          <li>無届営業や虚偽の届出に関する罰則と、弁護士・行政書士への相談の違い</li>
          <li>届出に必要な書類と費用、再開予定日を決める際の注意点</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="目次" className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">風営法の届出は後からでもできる？</a></li>
          <li><a href="#sec2" className="hover:underline">そもそも自分の配信や販売は無届営業に当たる？</a></li>
          <li><a href="#sec3" className="hover:underline">配信を始めた後に届出の必要性に気づきやすい6つのケース</a></li>
          <li><a href="#sec4" className="hover:underline">無届営業に気づいたときの対応｜5つのステップ</a></li>
          <li><a href="#sec5" className="hover:underline">無届営業にはどのような罰則がある？</a></li>
          <li><a href="#sec6" className="hover:underline">後から届出をするときに準備する書類と費用</a></li>
          <li><a href="#sec7" className="hover:underline">届出後、いつから配信・販売を再開できる？</a></li>
          <li>
            <a href="#sec8" className="hover:underline">風営法の届出を後から行う場合によくある質問（FAQ）</a>
            <ul className="mt-1.5 space-y-1 text-sm">
              {meta.faqs!.map((f, i) => (
                <li key={f.question}>
                  <a href={`#q${i + 1}`} className="hover:underline">Q{i + 1}. {f.question}</a>
                </li>
              ))}
            </ul>
          </li>
          <li><a href="#sec9" className="hover:underline">まとめ｜配信開始後に届出の必要性に気づいたら</a></li>
        </ol>
      </nav>

      {/* sec1 */}
      <section id="sec1" className="mb-12 scroll-mt-24">
        <h2 className={H2}>1. 風営法の届出は後からでもできる？</h2>

        <h3 className={H3}>1-1. 営業開始前に届出をするのが法律上の原則</h3>
        <p className={P}>
          風俗営業等の規制及び業務の適正化等に関する法律（以下「風営法」といいます。）第31条の7第1項は、映像送信型性風俗特殊営業を営もうとする者に対し、事務所所在地を管轄する公安委員会への営業開始の届出を義務づけています。また、風営法施行規則第58条第2項により、その提出期限は営業開始予定日の10日前までとされています。
        </p>
        <p className={P}>
          「売上が発生してから手続きをすればよい」「営業開始から10日以内に届け出ればよい」という意味ではありません。
        </p>
        <p className={P}>
          風営法上の届出と、税務署に提出する個人事業の開業届は別の制度です。確定申告をしている方や、開業届を提出済みの方であっても、それだけで映像送信型性風俗特殊営業の届出義務が履行されたことにはなりません。
        </p>

        <h3 className={H3}>1-2. 後からの届出で、過去の無届期間はどうなる？</h3>
        <p className={P}>
          現在の営業をいったん止め、今後の営業に必要な届出の準備を進めることはできます。しかし、過去に届出義務違反があった場合、後日の届出によってその違反が解消されるわけではありません。届出確認書が交付されたとしても、過去の行為について刑事責任を問われないことを保証するものではありません。
        </p>
        <p className={P}>
          所轄警察署での対応や必要な説明は個別の事実によって異なります。過去の営業開始時期と今後の予定を区別し、事実に沿って相談しましょう。
        </p>
        <FigureTable
          head={["確認したいこと","基本的な考え方"]}
          rows={[
            { icon: "file", label: "今後の営業の届出をしたい", value: "実態を整理したうえで所轄警察署に手続きの相談ができる。" },
            { icon: "scale", label: "過去の無届期間はどうなるか", value: "後からの届出で過去の無届状態がさかのぼって適法になることはない。" },
            { icon: "eye", label: "届出の必要性自体が分からない", value: "配信内容・収益構造・営業主体・開始時点等を確認する。" },
            { icon: "video", label: "すぐに配信を再開したい", value: "必要な届出や期限、その他の規制を確認する。提出しただけで直ちに再開できるとは限らない。" },
            { icon: "shield", label: "すでに警察から連絡がある", value: "刑事責任や捜査対応については弁護士に相談する。" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出方法と必要書類" },
          ]}
        />
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className={H2}>2. そもそも自分の配信や販売は無届営業に当たる？</h2>

        <p className={P}>
          配信アカウントを持っているだけで無届営業になるとは限りません。活動の実態を確認します。
        </p>
        <Figure
          title="無届営業に当たるかを確認する3つの視点"
        >
          <CardGrid
            cols={3}
            items={[
              { icon: "video", title: "何を提供しているか", body: "静止画・動画の内容と、営業の意図・実態" },
              { icon: "shop", title: "いつ営業を始めたか", body: "登録日や入金の有無だけでは決まらない" },
              { icon: "users", title: "誰が営業しているか", body: "個人・法人・所属事務所のうち、実質的に営む者" },
            ]}
          />
        </Figure>

        <h3 className={H3}>2-1. 映像送信型性風俗特殊営業の判断基準</h3>
        <p className={P}>
          風営法第2条第8項は、客の性的好奇心をそそるため、専ら性的な行為を表す場面や衣服を脱いだ人の姿態の映像を、電気通信設備を通じて客に見せる営業を「映像送信型性風俗特殊営業」と定めています。同項で除外される放送等は対象外です。
        </p>
        <p className={P}>
          警察庁の解釈運用基準（第7）によれば、映像には静止画と動画の双方が含まれます。「専ら」という要件は、営業者の意図と営業の実態を踏まえて判断されます。一般向けと成人向けのコンテンツが混在する場合は、特定の区画に別料金が設定されているなどの事情がない限り、ホームページ全体を通じて判断します。
        </p>
        <p className={P}>
          ライブ配信だけでなく、写真販売、会員制、過去の動画閲覧等も営業実態に応じて検討対象です。日常写真や一般向けの創作作品の公開だけを理由に届出が必要になるわけではありません。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第2条第8項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第7）" },
          ]}
        />
        <p className={P}>
          途中で提供内容を変更した場合は、変更の時期と内容を整理します。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-not-required", title: "映像送信型性風俗特殊営業の届出が不要なケースはある？" },
          ]}
        />

        <h3 className={H3}>2-2. 登録しただけなのか、実際に営業を開始したのか</h3>
        <p className={P}>
          アカウント作成日、本人確認をした日、初めて投稿した日、販売機能を有効化した日、最初の入金があった日は、必ずしも一致しません。どの日を営業開始と捉えるべきかは、具体的な活動の実態に応じて確認します。
        </p>
        <p className={P}>
          登録だけで公開・募集・販売を始めていない場合、登録日だけを理由に対象営業を開始したとは断定できません。一方、対象映像を営業として閲覧・購入できる状態にしていた場合は、振込の有無だけで未開業と判断することはできません。
        </p>
        <p className={P}>
          予約投稿や自動公開によって提供が始まっていないか、実際に利用者へ何が提供されていたかも確認しましょう。
        </p>

        <h3 className={H3}>2-3. 個人・法人・所属事務所のうち、誰に届出義務がある？</h3>
        <p className={P}>
          警察庁の解釈運用基準第18の4では、実質的に当該営業を営む者が届出義務を負うと整理されています。外部サイトがページ開設や料金回収を代行していることだけで、営業主体がプラットフォーム側になるわけではありません。
        </p>
        <p className={P}>
          自身が営業を営む場合と、事務所が営業主体で自身は出演業務のみを担う場合とでは判断が異なり得ます。
        </p>
        <p className={P}>
          事務所から「届出済み」と説明されている方は、届出主体、対象ページ、契約上の役割と収益の帰属を確認しましょう。
        </p>
        <p className={P}>
          また、日本国内で営業を営んでいる場合、サーバーやプラットフォームが外国にあること自体は届出不要の根拠にはなりません。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          ]}
        />
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className={H2}>3. 配信を始めた後に届出の必要性に気づきやすい6つのケース</h2>

        <p className={P}>
          以下は判断のポイントを示す想定事例です。実際の相談事例ではありません。
        </p>

        <h3 className={H3}>ケース1：有料配信を始めた後に、届出番号の存在を知った</h3>
        <p className={P}>
          すでに有料販売を開始している場合は、映像の内容、公開・募集時期、収益の仕組み、現在の販売状況を確認します。無届営業の可能性があれば、対象となる販売をいったん止めましょう。
        </p>
        <p className={P}>
          プラットフォームによる番号確認と法令に基づく届出は別のものです。番号提出の案内が来るまで営業してよいという法律上の猶予期間があるわけではありません。
        </p>
        <RelatedArticles
          articles={[
            { slug: "myfans-fuei-notification-number", title: "myfansで風営法の届出番号を求められたら？" },
          ]}
        />

        <h3 className={H3}>ケース2：無料投稿から、投げ銭や有料プランの利用に切り替えた</h3>
        <p className={P}>
          会員制や単品販売、投げ銭等を途中で始めた場合、課金だけで法の対象になるとも、無料だから必ず対象外になるともいえません。
        </p>
        <p className={P}>
          変更前後の公開内容、目的、料金を整理し、届出の対象となる営業に該当するか、該当する場合はいつからかを確認します。
        </p>

        <h3 className={H3}>ケース3：新しい配信サイトを追加したが、届出は以前のサイトだけだった</h3>
        <p className={P}>
          警察庁の解釈運用基準第18の4では営業ごとの届出が示され、インターネット利用型では通常ホームページ単位で整理されます。
        </p>
        <p className={P}>
          既存の届出がどの営業に対応しているか、追加したページは独立した営業なのか、単なる同一営業の変更なのかを確認してください。すべてのURL追加が変更届で済むわけでも、すべてが新規届出になるわけでもありません。
        </p>
        <Refs
          items={[
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の4）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の届出ルール" },
          ]}
        />

        <h3 className={H3}>ケース4：事務所所属から個人での活動に切り替えた</h3>
        <p className={P}>
          事務所が営業主体だった期間と独立後を区別し、移行時期、アカウントや収益の管理者、契約等を確認します。退所後も以前の事務所の番号をそのまま使えると考えず、独立後の届出の要否を確認しましょう。
        </p>
        <RelatedArticles
          articles={[
            { slug: "stripchat-fuei-notification-individual-studio", title: "Stripchatの個人配信と事務所所属・スタジオ運営の違い" },
          ]}
        />

        <h3 className={H3}>ケース5：届出をしていたつもりだったが、書類に不備があった</h3>
        <p className={P}>
          届出書を提出したつもりでも、法令上必要な添付書類が欠けていれば、届出義務を履行したとは認められません。行政手続法第37条と警察庁の解釈運用基準（第18の7）では、届出書の記載や添付書類など、法令上の形式的な要件を満たすことが前提とされています。
        </p>
        <p className={P}>
          以前に提出した書類の控え、補正に関する連絡、届出確認書の有無を確認しましょう。確認書の紛失と、適法な届出自体がなされていないことは異なります。
        </p>
        <Refs
          items={[
            { href: URL_GYOTE, label: "行政手続法第37条" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の7）" },
          ]}
        />

        <h3 className={H3}>ケース6：配信を休んでいるので営業は終了したと思っていた</h3>
        <p className={P}>
          新規投稿を止めていても、既存コンテンツが購入・閲覧できたり会員料金が自動更新されたりしている場合があります。顧客への提供が継続していないか確認しましょう。
        </p>
        <p className={P}>
          「最後に配信した日」と「営業が終了した日」は同じとは限りません。過去に購入した方への提供や返金等に関して、利用契約と法令を踏まえた対応も必要になります。
        </p>
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className={H2}>4. 無届営業に気づいたときの対応｜5つのステップ</h2>

        <p className={P}>
          まず、現在も配信や販売が続いていないかを確認します。そのうえで、過去の活動と今後の予定を分けて整理しましょう。
        </p>
        <Figure title="気づいてから再開までの5つのステップ">
          <Steps
            items={[
              { title: "配信・販売を止める" },
              { title: "これまでの経緯を整理する" },
              { title: "刑事責任と届出を分けて相談" },
              { title: "所轄警察署に手続きを確認" },
              { title: "再開予定日を確認", body: "新たな届出は営業開始予定日の10日前まで" },
            ]}
          />
        </Figure>

        <h3 className={H3}>STEP 1　対象となる配信・販売をいったん止める</h3>
        <p className={P}>
          新規配信に加えて、過去の投稿の販売、新規の会員募集、継続課金、既存会員への提供状況も確認し、無届営業に当たるおそれがある活動をいったん止めましょう。ここでいう停止は、違反の継続を防ぐために自主的に行う対応です。
        </p>
        <p className={P}>
          停止方法が分からない場合は、利用しているサイトの公式サポートに確認しましょう。既存会員への対応や返金については規約・契約を確認し、必要に応じて弁護士に相談してください。
        </p>
        <p className={P}>
          配信や販売を止める際も、公開日時が分かる管理画面の記録や売上履歴、契約書類などは保管し、過去の活動を隠すために削除・改変しないでください。
        </p>

        <h3 className={H3}>STEP 2　活動開始から現在までの経緯を整理する</h3>
        <p className={P}>
          次に、実際に提供した内容、販売の開始時期、サービス追加、所属事務所の変更等を時系列に整理します。
        </p>
        <p className={P}>
          書類から確認できる日付と、記憶に頼っている日付を区別してください。正確な日付が分からない場合は「日付不明」としたうえで、資料で確認できた期間を記載しましょう。
        </p>
        <p className={P}>
          次の表は相談前に経緯を整理するためのものです。届出に必要な書類は
          <a href="#sec6" className="text-violet-700 hover:underline">第6章</a>
          で説明します。
        </p>
        <FigureTable
          head={["整理する項目","確認する主な資料・内容"]}
          rows={[
            { icon: "globe", label: "利用したサイト", value: "サイト名、営業ページのURL、活動名、利用期間、現在の状態。" },
            { icon: "video", label: "過去の活動", value: "登録日、最初の公開、販売・会員募集開始、提供内容の変化。" },
            { icon: "yen", label: "取引状況", value: "契約や料金体系、売上発生・振込の記録、継続課金の有無。" },
            { icon: "user", label: "営業主体", value: "個人・法人・事務所の別、契約関係、価格決定や収益管理の実態。" },
            { icon: "file", label: "届出歴", value: "営業開始届出書の控え、確認書、変更・廃止届、補正連絡。" },
            { icon: "ban", label: "配信・販売の停止状況", value: "停止した日、停止した機能、既存利用者への提供状況。" },
            { icon: "shop", label: "再開の予定", value: "予定する事務所、提供内容、対象ページ、再開希望時期。" },
          ]}
        />
        <p className={P}>
          個人情報や機微な映像そのものを不用意に送らず、必要な資料と安全な共有方法を相談先に確認しましょう。
        </p>

        <h3 className={H3}>STEP 3　過去の刑事責任と今後の届出を分けて相談する</h3>
        <p className={P}>
          すでに警察による事情聴取や資料提出の要請がある場合、逮捕や罰則に関して不安がある場合などは、個別の刑事責任・捜査対応について弁護士に相談しましょう。
        </p>
        <p className={P}>
          行政書士は、営業形態の整理、届出書類の作成や提出手続きなどを支援します。刑事事件の弁護や、個別の刑事処分の見通しに関する相談は弁護士の業務です。
        </p>
        <Figure
          title="相談先の使い分け"
        >
          <CardGrid
            cols={3}
            items={[
              { icon: "scale", title: "弁護士", body: "過去の刑事責任、捜査への対応、刑事処分の見通し" },
              { icon: "file", title: "行政書士", body: "営業形態の整理、届出書類の作成、提出手続き" },
              { icon: "building", title: "所轄警察署", body: "今後必要な届出、経緯の説明、追加資料の確認" },
            ]}
          />
        </Figure>
        <p className={P}>
          すでに営業していたという事実を伏せて、単なる新規開業として書類作成を依頼することは適切ではありません。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-police-consultation", title: "風営法の届出で警察署に聞かれること" },
          ]}
        />

        <h3 className={H3}>STEP 4　所轄警察署に今後の手続きを確認する</h3>
        <p className={P}>
          届出先は、原則として営業の事務所所在地を管轄する公安委員会です。実際の提出窓口は通常、その地域を所轄する警察署の生活安全関係の担当部署になります。
        </p>
        <p className={P}>
          必要な届出、営業経緯の説明、追加資料を確認します。事務所を移転する場合は、過去の営業に関する管轄と今後の届出先が異なる可能性もあります。
        </p>
        <p className={P}>
          全国共通の法的要件と、地域や個別事情によって追加確認が必要な事項を区別しましょう。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第1項" },
            { href: URL_MPD, label: "警視庁・届出窓口と必要書類" },
            { href: URL_MIYAGI, label: "宮城県警察・映像送信型性風俗特殊営業の届出" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-police-jurisdiction", title: "風営法の届出先となる所轄警察署の調べ方" },
          ]}
        />

        <h3 className={H3}>STEP 5　再開予定日と必要な手続きを確認する</h3>
        <p className={P}>
          必要な手続きを確認し、無届の状態で対象営業を再開しないようにしましょう。新たに営業開始届出書を提出する場合は、風営法施行規則第58条第2項に定める「営業開始予定日の10日前まで」という期限を踏まえ、再開予定日を所轄警察署に相談してください。
        </p>
        <p className={P}>
          警察署への相談や書類の作成だけでは、届出の手続きは完了しません。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第58条第2項" },
          ]}
        />
      </section>

      <ConsultButtons lead="今後の営業に必要な届出の書類や手続きの進め方について、行政書士がご相談を承ります。" />

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className={H2}>5. 無届営業にはどのような罰則がある？</h2>

        <h3 className={H3}>5-1. 無届営業と虚偽の届出には罰則が定められている</h3>
        <p className={P}>
          風営法第53条第5号は、所定の営業開始届出書を提出せずに性風俗関連特殊営業を営んだ場合に、6か月以下の拘禁刑もしくは100万円以下の罰金、またはその両方を科すと定めています。映像送信型性風俗特殊営業も対象です。同条第6号は、虚偽の記載がある営業開始届出書や所定の添付書類を提出した場合にも、同じ罰則を定めています。
        </p>
        <p className={P}>
          2025年6月1日に懲役・禁錮が廃止され、拘禁刑が導入されました。過去の行為についてどの時点の法令が適用されるかは、行為時や法改正に関する経過措置等を含めて、個別に確認する必要があります。
        </p>
        <p className={P}>
          2025年の風営法改正では、風俗営業の無許可営業等に対する罰則が強化されました。ただし、風営法第3条の許可を要する営業を無許可で営んだ場合と、映像送信型性風俗特殊営業を無届で営んだ場合とでは、適用される罰則の規定が異なります。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第49条・第53条第5号、第6号" },
            { href: URL_MOJ, label: "法務省・拘禁刑の導入" },
            { href: URL_NPA_2025, label: "警察庁・2025年の風営法改正の概要（PDF）" },
          ]}
        />

        <h3 className={H3}>5-2. 届出の必要性を知らなかった場合はどうなる？</h3>
        <p className={P}>
          刑法第38条第3項は、法律を知らなかったことだけで故意が否定されるわけではないと定めています。同項には、情状により刑を減軽できるとのただし書きもあります。届出が必要だと後から知ったという事情だけで、当然に処罰を免れるとはいえません。
        </p>
        <p className={P}>
          実際に犯罪が成立するかどうかは、届出の対象となる営業を行っていたか、誰が営業を営んでいたかなどの事実関係によっても異なります。個別の刑事責任や捜査への対応については弁護士に相談してください。
        </p>
        <Refs
          items={[
            { href: URL_PENAL, label: "刑法第38条第3項" },
          ]}
        />

        <h3 className={H3}>5-3. 届出をしたら必ず逮捕される？</h3>
        <p className={P}>
          今後の届出を相談したことだけで、必ず逮捕や起訴に至るとはいえません。対応は個別の事実関係によって異なります。
        </p>
        <p className={P}>
          一方、「自主的に相談すれば絶対に逮捕されない」ともいえません。すでに警察から連絡を受けている場合は、弁護士に相談しましょう。
        </p>
        <p className={P}>
          行政上も、営業者やその代理人等が営業に関して風営法や同法に基づく命令・条例に違反した場合には、風営法第31条の9第1項に基づき、公安委員会が必要な指示をすることがあります。刑事罰、行政上の対応、プラットフォーム独自の規約に基づく措置は分けて考えましょう。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の9第1項" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "video-fuuei-penalty", title: "映像送信型性風俗特殊営業の無届営業は違法？罰則と摘発事例" },
          ]}
        />
      </section>

      {/* sec6 */}
      <section id="sec6" className="mb-12 scroll-mt-24">
        <h2 className={H2}>6. 後から届出をするときに準備する書類と費用</h2>

        <h3 className={H3}>6-1. 再開に向けた届出書類</h3>
        <p className={P}>
          警視庁の案内では、新たに映像送信型性風俗特殊営業の営業開始届出をする場合の基本書類は次のとおりです。
        </p>
        <FigureTable
          head={["必要書類","確認事項"]}
          rows={[
            { icon: "file", label: "営業開始届出書（別記様式第31号）", href: URL_FORM31, value: "営業者名、呼称、事務所、映像提供ページ等を正確に記載する。" },
            { icon: "contract", label: "営業の方法を記載した書類（別記様式第32号）", href: URL_FORM32, value: "予定する営業方法を実態に沿って整理する。" },
            { icon: "building", label: "事務所の使用権原を疎明する書類", value: "賃貸借契約書の写し、使用承諾書、建物登記事項証明書等。" },
            { icon: "user", label: "住民票の写し（個人の場合）", value: "警視庁の案内では本籍の記載が必要。外国人の場合は国籍を記載。" },
            { icon: "layers", label: "法人関係書類（法人の場合）", value: "定款、法人の登記事項証明書、役員全員の住民票の写し（記載事項は上記と同様）。" },
          ]}
        />
        <p className={P}>
          以前から活動していた場合は、過去と今後の営業内容の違いや停止状況等の説明を求められる場合があります。追加資料は所轄警察署に確認します。
        </p>
        <p className={P}>
          営業開始届出書には「営業を開始しようとする年月日」を記載する欄があります。すでに営業していた場合は、実際に配信や販売を始めた日、停止した日、今後の再開希望日を分けて整理し、この欄の記載方法を所轄警察署に確認しましょう。過去の営業を伏せたり、事実と異なる日付を記載したりしないでください。
        </p>
        <Refs
          items={[
            { href: URL_MPD, label: "警視庁・営業開始届出の必要書類" },
            { href: URL_FORM31_EX, label: "警視庁・営業開始届出書の記載例（PDF）" },
            { href: URL_RULE, label: "風営法施行規則第58条・第60条" },
          ]}
        />

        <h3 className={H3}>6-2. 事務所の確保で注意すること</h3>
        <p className={P}>
          映像をオンラインで配信する場合であっても、事務所所在地の整理は必要です。現在住んでいる自宅を事務所にするなら、実際の営業管理を行う場所であることや、事業利用が賃貸借契約等に合致しているかを確認してください。
        </p>
        <p className={P}>
          第三者の住所や形式的な住所だけを届出に記載するのではなく、届出書と実際の営業内容が一致していることが重要です。
        </p>
        <RelatedArticles
          articles={[
            { slug: "fuei-home-office", title: "自宅を事務所にして届出をする場合の注意点" },
          ]}
        />

        <h3 className={H3}>6-3. 届出にかかる費用の内訳</h3>
        <p className={P}>
          費用としては、警察署へ納める届出手数料、住民票や登記事項証明書などの資料取得費、行政書士へ依頼する場合の報酬等を考慮します。宮城県警察は当該営業開始届出の手数料を3,400円と案内しています。実際の納付額や納付方法は、所轄警察署に確認してください。
        </p>
        <Refs
          items={[
            { href: URL_MIYAGI, label: "宮城県警察・届出手数料" },
          ]}
        />
        <p className={P}>
          なないろ風営届出サポートの
          <Link href="/#pricing" className="text-violet-700 hover:underline">料金プラン</Link>
          は、URL1件当たり、届出書類の作成プランが50,000円（税抜）、書類作成＋警察署への届出代理プランが70,000円（税抜）です。警察署に納める手数料等は別途かかります。書類作成は全国対応で、届出代理は主たる営業所が関東地方にある場合に限ります。複数のサイトを利用する場合は、届出件数に応じて別途お見積もりします。
        </p>
        <p className={P}>
          過去の刑事責任などについて弁護士に相談する場合は、届出支援とは別のサービスです。具体的な費用と支援範囲は事前に確認してください。
        </p>
      </section>

      {/* sec7 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className={H2}>7. 届出後、いつから配信・販売を再開できる？</h2>

        <h3 className={H3}>7-1. 届出書を提出した日と営業開始予定日の違い</h3>
        <p className={P}>
          新たに営業開始の届出が必要な場合、届出書を提出した当日にそのまま再開できるわけではありません。営業開始予定日の10日前までに届け出る必要があります。
        </p>
        <p className={P}>
          行政手続法第37条によれば、記載事項や添付書類などの形式上の要件を満たした届出が法令上の提出先に到達した時点で、手続上の届出義務が履行されたものとされます。書類を最初に提出した日、必要な補正を終えて形式上の要件を満たした届出が到達した日、届出確認書の交付日、営業開始予定日は、それぞれ異なることがあります。
        </p>
        <Refs
          items={[
            { href: URL_RULE, label: "風営法施行規則第58条第2項" },
            { href: URL_GYOTE, label: "行政手続法第37条" },
          ]}
        />
        <Figure
          title="それぞれ異なることがある4つの日"
        >
          <CardGrid
            cols={2}
            items={[
              { icon: "file", title: "書類を最初に提出した日", body: "不備があれば補正が必要になる" },
              { icon: "shield", title: "要件を満たした届出が到達した日", body: "手続上の届出義務が履行されたものとされる" },
              { icon: "contract", title: "届出確認書の交付日", body: "確認書は営業の許可証や免責の証明ではない" },
              { icon: "shop", title: "営業開始予定日", body: "新たな届出は、この日の10日前までに行う" },
            ]}
          />
        </Figure>
        <p className={P}>
          届出確認書（別記様式第33号）は、適法な届出書の提出があった場合に交付される書面です。営業の許可証でも、過去の営業についての免責を証明する書面でもありません。再開予定日を決める際は、提出期限に加え、個別に必要な対応が残っていないかも確認してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の7第2項・第31条の2第4項" },
            { href: URL_NPA, label: "警察庁・風営法等の解釈運用基準（第18の8）" },
            { href: URL_FORM33, label: "届出確認書（別記様式第33号・PDF）" },
          ]}
        />
        <RelatedArticles
          articles={[
            { slug: "fuei-processing-time", title: "映像送信型性風俗特殊営業の届出は何日でできる？" },
          ]}
        />

        <h3 className={H3}>7-2. 再開前には届出以外の法令・規約も確認する</h3>
        <p className={P}>
          風営法の届出を行ったとしても、18歳未満の者を客にすることの禁止、少年の利用防止、広告規制等、同法第31条の8その他の関係規定を守る必要があります。
        </p>
        <p className={P}>
          また、刑法のわいせつ物に関する規制、児童ポルノ禁止法、著作権やプライバシー、出演者本人の自由な同意、AV出演被害防止・救済法の適用など、コンテンツによって別の法令が問題となります。届出済みであればどのような映像でも公開できるということではありません。具体的な適法性や権利侵害については弁護士に相談してください。
        </p>
        <Refs
          items={[
            { href: URL_LAW, label: "風営法第31条の8" },
            { href: URL_PENAL, label: "刑法第175条" },
            { href: URL_AV, label: "内閣府・AV出演被害防止・救済法の内容" },
          ]}
        />

        <h3 className={H3}>7-3. 再び無届営業にならないために</h3>
        <p className={P}>
          今後、新しいプラットフォームを追加するとき、法人化や事務所移転を行うとき、扱うコンテンツや営業方法が変わるときには、実施前に必要手続きを確認しましょう。
        </p>
        <p className={P}>
          届出時の書類を保管し、各営業ページと届出の対応関係を一覧にしておくことが役立ちます。管理担当者が複数いる場合は、誰が変更の確認をするのか、運営条件をいつ再確認するのかを決めておきます。
        </p>
        <RelatedArticles
          articles={[
            { slug: "after-fuei-notification", title: "映像送信型性風俗特殊営業の届出後にやるべきこと" },
          ]}
        />
      </section>

      {/* sec8 */}
      <section id="sec8" className="mb-12 scroll-mt-24">
        <h2 className={H2}>8. 風営法の届出を後から行う場合によくある質問（FAQ）</h2>

        <div className="space-y-4">
          {meta.faqs!.map((f, i) => (
            <div key={f.question} id={`q${i + 1}`} className="bg-white border border-gray-200 rounded-xl p-5 scroll-mt-24">
              <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
                Q{i + 1}. {f.question}
              </h3>
              <Answer>
                {f.answer}
              </Answer>
            </div>
          ))}
        </div>
      </section>

      {/* sec9 */}
      <section id="sec9" className="mb-12 scroll-mt-24">
        <h2 className={H2}>9. まとめ｜配信開始後に届出の必要性に気づいたら</h2>

        <p className={P}>
          すでに配信を始めている方も、今後の営業に必要な風営法の届出について相談することはできます。ただし、後から届出をしたことによって、過去の無届営業がさかのぼって適法になるわけではありません。
        </p>
        <p className={P}>
          無届営業の可能性がある場合は、配信や販売をいったん止め、いつから何を提供していたか、現在も購入や閲覧ができるかを整理しましょう。
        </p>
        <p className={P}>
          新たに営業開始の届出をする場合、提出期限は営業開始予定日の10日前までです。過去の刑事責任や捜査への対応は弁護士に、今後の届出手続きは所轄警察署や行政書士に相談し、必要な手続きを確認したうえで再開しましょう。
        </p>

        <h3 className={H3}>すでに配信・販売を始めていて、届出にお悩みの方へ</h3>
        <p className={P}>
          <Link href="/" className="text-violet-700 hover:underline">なないろ風営届出サポート</Link>
          は、映像送信型性風俗特殊営業の届出実績が豊富です。届出に向けた営業内容の整理、必要書類の作成、対象地域における届出代理を支援しています。ご相談から届出まで、経験豊富な2名の行政書士が対応します。
        </p>
        <p className={P}>
          すでに活動を始めていた方は、対象となるサイト、営業を始めた時期、利用しているアカウント、現在の公開状況、事務所、過去の届出の有無等をお知らせください。映像や個人情報を含む資料を送る前に、必要な資料と共有方法をご確認ください。
        </p>
        <p className={P}>
          過去の刑事責任・捜査対応・顧客との紛争等は弁護士へご相談ください。
        </p>
        <p className={P}>
          <Link href="/#contact" className="text-violet-700 hover:underline">映像送信型性風俗特殊営業の届出について相談する</Link>
        </p>
      </section>

      {/* 参考資料・出典、情報確認日、注意書き（長いため折りたたみ。内容は初期HTMLに含まれる） */}
      <section className="mb-12">
        <details className="border border-gray-200 rounded-xl p-4 md:p-5">
          <summary className="cursor-pointer font-bold text-gray-900">参考資料・出典</summary>
          <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm leading-relaxed">
            <li><Ext href={URL_LAW}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律」第2条第8項、第31条の7、第31条の8、第31条の9、第49条、第53条等</Ext></li>
            <li><Ext href={URL_RULE}>e-Gov法令検索「風俗営業等の規制及び業務の適正化等に関する法律施行規則」第58条、第60条、第61条</Ext></li>
            <li><Ext href={URL_NPA}>警察庁「風俗営業等の規制及び業務の適正化等に関する法律等の解釈運用基準について（通達）」（令和8年7月1日）第7、第18（4・7・8）</Ext></li>
            <li><Ext href={URL_GYOTE}>e-Gov法令検索「行政手続法」第37条</Ext></li>
            <li><Ext href={URL_PENAL}>e-Gov法令検索「刑法」第38条、第175条</Ext></li>
            <li><Ext href={URL_MPD}>警視庁「性風俗関連特殊営業、深夜における酒類提供飲食店営業の届出」</Ext></li>
            <li><Ext href={URL_FORM31}>警視庁・営業開始届出書（別記様式第31号・PDF）</Ext></li>
            <li><Ext href={URL_FORM31_EX}>警視庁・営業開始届出書の記載例（別記様式第31号・PDF）</Ext></li>
            <li><Ext href={URL_FORM32}>警視庁・営業の方法（別記様式第32号・PDF）</Ext></li>
            <li><Ext href={URL_FORM33}>e-Gov・届出確認書（別記様式第33号・PDF）</Ext></li>
            <li><Ext href={URL_MIYAGI}>宮城県警察「映像送信型性風俗特殊営業の届出」</Ext></li>
            <li><Ext href={URL_MOJ}>法務省「拘禁刑下の矯正処遇等について」</Ext></li>
            <li><Ext href={URL_NPA_2025}>警察庁・2025年の風営法改正の概要（PDF）</Ext></li>
            <li><Ext href={URL_AV}>内閣府男女共同参画局「AV出演被害防止・救済法の内容」</Ext></li>
            <li><Link href="/#pricing" className="text-violet-700 hover:underline">なないろ風営届出サポートの料金プラン</Link></li>
          </ul>
          <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600 leading-relaxed space-y-2">
            <p>情報確認日：2027年1月2日</p>
            <p>※本記事は情報確認日時点の法令及び公開されている警察の案内等を基にした一般的な解説です。過去の行為に適用される法令は行為時の状況等により異なり得ます。個別の刑事責任や紛争対応は弁護士にご相談ください。</p>
          </div>
        </details>
      </section>

      <RelatedArticles
        articles={[
          { slug: "video-fuuei-penalty", title: "映像送信型性風俗特殊営業の無届営業は違法？罰則と摘発事例を行政書士が解説" },
          { slug: "fuei-police-consultation", title: "風営法の届出で警察署に聞かれること｜事前相談のポイントを行政書士が解説" },
          { slug: "fuei-processing-time", title: "映像送信型性風俗特殊営業の届出は何日でできる？営業開始までの期間を解説" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
