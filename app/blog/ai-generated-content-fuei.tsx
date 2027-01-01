// app/blog/ai-generated-content-fuei.tsx
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import ConsultButtons from "../components/ConsultButtons";
import { Answer, CardGrid, DecisionSteps, Figure, FigureTable, FlowRow, KeyPoint, StatusLabel, Steps } from "../components/ArticleFigures";
import RelatedArticles from "../components/RelatedArticles";
import Image from "next/image";
import Link from "next/link";

export const meta: PostMeta = {
  slug: "ai-generated-content-fuei",
  title: "AI生成のアダルト画像・動画の販売に風営法の届出は必要？行政書士が解説",
  description:
    "AI生成のアダルト画像・動画を販売する場合、映像送信型性風俗特殊営業の届出は必要？完全AI生成、実写加工、顔交換、AIイラストの違いや、Fanvue・myfansの利用規約、関係法令について行政書士が解説します。",
  keywords: [
    "AI アダルト画像 風営法",
    "AI生成 風営法 届出",
    "AI アダルト画像 販売 違法",
    "AI美女 販売 届出",
    "AI動画 映像送信型性風俗特殊営業",
    "ディープフェイク 風営法",
    "Fanvue 風営法",
    "myfans AI 届出",
    "行政書士",
  ],
  ogImage: "/ai_adult.png",
  robots: "index, follow",
  publishedTime: "2026-12-24T00:00:00+09:00",
  modifiedTime: "2026-12-24T00:00:00+09:00",
  isPublished: true,
  cat: "プラットフォーム・個人",
  date: "2026-12-24",
  faqs: [
    {
      question: "AI美女の画像を有料販売するだけでも風営法の届出は必要ですか？",
      answer:
        "画像販売であることだけで届出の要否は決まりません。画像の内容、生成方法、実在人物の使用の有無、営業実態等を踏まえて判断します。",
    },
    {
      question: "全てAIで生成した架空の人物であれば届出は不要ですか？",
      answer:
        "完全AI生成の実写風画像に関する明示的な判断基準は確認できません。所轄警察署への事前確認をおすすめします。",
    },
    {
      question: "顔だけAIで変換してライブ配信する場合、届出は必要ですか？",
      answer:
        "法の定義に該当する実写の性的映像を営業として配信する場合、顔をAIで変換していても原則として届出が必要と考えられます。",
    },
    {
      question: "海外のAIコンテンツ販売サイトを利用する場合も届出は必要ですか？",
      answer:
        "日本国内で映像送信型性風俗特殊営業を営んでいる場合は、海外のプラットフォームを利用していても届出の対象となり得ます。",
    },
    {
      question: "AI生成画像を無料で公開する場合も届出は必要ですか？",
      answer:
        "非営利の個人的な公開と、有料会員への誘導を伴う営業では評価が異なり得ます。無料という理由だけでなく、営業全体から判断する必要があります。",
    },
  ],
};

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

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>完全AI生成・実写加工・AIイラストで届出の要否がどう変わるか</li>
          <li>風営法第2条第8項の「人の姿態」とAI生成の架空の人物の関係</li>
          <li>Fanvue・myfansなどプラットフォームのAI利用方針と日本の風営法の違い</li>
          <li>刑法、肖像権、著作権などAI生成コンテンツで注意すべき他の法律</li>
        </ul>
      </div>

      {/* 目次 */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl mb-8 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">AI生成のアダルト画像・動画に風営法の届出は必要？</a></li>
          <li><a href="#sec2" className="hover:underline">風営法はAI生成の画像・動画をどのように規制するのか</a></li>
          <li><a href="#sec3" className="hover:underline">ケース別に見るAI生成画像・動画の届出要否</a></li>
          <li><a href="#sec4" className="hover:underline">AI生成の成人向けコンテンツに対応する主なプラットフォーム</a></li>
          <li><a href="#sec5" className="hover:underline">AI生成のアダルト画像・動画の販売で注意すべきその他の法律</a></li>
          <li><a href="#sec6" className="hover:underline">AIコンテンツの販売を始める前に確認すべきこと</a></li>
          <li><a href="#sec7" className="hover:underline">AI生成コンテンツの販売と風営法に関するよくある質問</a></li>
          <li><a href="#sec8" className="hover:underline">まとめ</a></li>
        </ol>
      </div>

      {/* リード文 */}
      <p className="text-gray-700 leading-relaxed mb-4">
        生成AIの普及により、架空の人物の画像・動画の販売や、実在する配信者の顔をAIで変換するライブ配信が広がっています。FanvueやmyfansはAI生成コンテンツも条件付きで認めています。
      </p>
      <p className="text-gray-700 leading-relaxed mb-10">
        こうした成人向けコンテンツの販売・配信に映像送信型性風俗特殊営業の届出は必要なのでしょうか。生成・加工方法別の届出要否と、法律上の注意点を解説します。
      </p>

      {/* sec1 */}
      <section id="sec1" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          1. AI生成のアダルト画像・動画に風営法の届出は必要？
        </h2>

        <KeyPoint>AIの使用自体で届出の要否が決まるわけではありません。</KeyPoint>
        <p className="text-gray-700 leading-relaxed mb-4">
          実在する人物を撮影した映像をAIで加工した場合と、実在しない人物をAIで生成した場合とでは、風営法上の評価が異なる可能性があります。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">1-1. AI生成コンテンツの届出要否一覧</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          日本国内で性的好奇心をそそる映像の提供を主とする有料配信事業を営む場合を前提とすると、現行法に基づく届出の要否は、概ね以下のように整理できます。
        </p>

        <FigureTable
          head={["コンテンツの種類", "届出の要否"]}
          rows={[
            { icon: "video", label: "実在する人物の性的な写真・動画", value: "原則必要", tone: "need" },
            { icon: "face", label: "実写映像の顔をAIで変換したもの", value: "原則必要", tone: "need" },
            { icon: "layers", label: "実写映像とAI生成映像を組み合わせたもの", value: "個別判断", tone: "case" },
            { icon: "ai", label: "完全AI生成の実写風画像・動画", value: "所轄警察署への事前確認を推奨", tone: "case" },
            { icon: "avatar", label: "架空の人物を描いたAIイラスト・アニメ", value: "対象外と解する余地が大きい", tone: "none" },
            { icon: "image", label: "性的な内容を含まないAIモデルの画像・動画", value: "原則不要", tone: "none" },
          ]}
          note="※日本国内で性的好奇心をそそる映像の提供を主とする有料配信事業を営む場合を前提とした整理です。"
        />

        <p className="text-gray-700 leading-relaxed mb-4">
          上記は現行法と公表資料に基づく実務上の整理で、警察庁が類型ごとに示した判断基準ではありません。実写風の完全AI生成コンテンツは、営業開始前の個別確認が望ましいでしょう。
        </p>
      </section>

      {/* sec2 */}
      <section id="sec2" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          2. 風営法はAI生成の画像・動画をどのように規制するのか
        </h2>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">2-1. 映像送信型性風俗特殊営業の法律上の定義</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          風営法（風俗営業等の規制及び業務の適正化等に関する法律）第2条第8項は、映像送信型性風俗特殊営業を以下のように定義しています。
        </p>

        <blockquote className="my-6 bg-gray-50 border-l-4 border-violet-400 rounded-r-xl p-5">
          <p className="text-gray-700 leading-relaxed">
            この法律において「映像送信型性風俗特殊営業」とは、専ら、性的好奇心をそそるため性的な行為を表す場面又は衣服を脱いだ人の姿態の映像を見せる営業で、電気通信設備を用いてその客に当該映像を伝達すること（放送又は有線放送に該当するものを除く。）により営むものをいう。
          </p>
          <footer className="mt-3 text-xs md:text-sm text-gray-500">
            風俗営業等の規制及び業務の適正化等に関する法律 第2条第8項
          </footer>
        </blockquote>

        <p className="text-gray-700 leading-relaxed mb-4">
          届出の要否は、主に次の点から検討します。
        </p>
        <Figure title="届出の要否を検討するポイント">
          <CardGrid
            items={[
              { icon: "eye", title: "専ら性的好奇心をそそることを目的としているか" },
              { icon: "video", title: "法律が規定する性的な行為や人の姿態の映像を提供しているか" },
              { icon: "signal", title: "インターネット等の電気通信設備を用いて顧客に映像を伝達しているか" },
              { icon: "shop", title: "これらを営業として行っているか" },
            ]}
          />
        </Figure>
        <p className="text-gray-700 leading-relaxed mb-4">
          月額制か都度販売かだけで結論が変わるものではありません。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">2-2. 写真や静止画も規制対象になる</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          警察庁の2026年7月1日付「風俗営業等の規制及び業務の適正化等に関する法律等の解釈運用基準」によれば、風営法第2条第8項にいう映像には、静止画と動画の双方が含まれます。写真集や画像データのみの販売でも、内容や営業実態によっては届出の対象となり得ます。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          また、性的好奇心をそそることを目的とした営業かどうかは、映像の内容や割合、営業者の意図、実態を踏まえて判断する必要があります。同基準には一定の性的描写がおおむね2割以上含まれる場合の判断目安も示されていますが、これを下回れば必ず届出が不要になるという趣旨ではありません。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">2-3. 「人の姿態」にAIで生成した架空の人物は含まれるのか</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          生成AIとの関係で問題となるのが「人の姿態」という文言です。文言に着目すれば、実在する人物を使用せずに生成した架空の人物は規制対象に該当しないと解する余地があります。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          他方、条文には「性的な行為を表す場面」という表現もあり、人物の実在性だけではなく、映像の内容や法律の趣旨も考慮する必要があります。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          現時点で、警察庁の公表する解釈運用基準には、完全AI生成の実写風画像・動画に特化した明示的な判断基準は確認できません。AIで生成した架空の人物であることのみを理由として、一律に届出不要と判断することには慎重であるべきです。
        </p>

        <p className="text-sm text-gray-500 leading-relaxed mb-2">
          参照：
          <a
            href="https://laws.e-gov.go.jp/law/323AC0000000122"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            風営法（e-Gov法令検索）
          </a>
          、
          <a
            href="https://www.npa.go.jp/laws/notification/seian/hoan/hoantsutatu2/R080701kaisiyaku.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            警察庁・解釈運用基準（2026年7月1日）
          </a>
        </p>

        <RelatedArticles
          articles={[
            {
              slug: "fuei-not-required",
              title: "映像送信型性風俗特殊営業の届出が不要なケースはある？",
            },
          ]}
        />
      </section>

      {/* sec3 */}
      <section id="sec3" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          3. ケース別に見るAI生成画像・動画の届出要否
        </h2>

        <Figure title="成人向けコンテンツの作られ方と、届出の考え方" note="いずれも技術の名称だけでは決まらず、映像の内容や営業の実態に応じて判断します。">
          <div className="space-y-3">
            <FlowRow
              title="完全AI生成の実写風モデル"
              steps={[
                { icon: "ai", label: "AIが架空の人物を生成" },
                { icon: "image", label: "実写風の画像・動画" },
                { icon: "shop", label: "継続して販売" },
              ]}
              result={<StatusLabel tone="case">所轄警察署への事前確認を推奨</StatusLabel>}
            />
            <FlowRow
              title="実在する人物をAI加工"
              steps={[
                { icon: "video", label: "実在人物の撮影映像" },
                { icon: "face", label: "AIが顔や身体を加工" },
                { icon: "shop", label: "販売・配信" },
              ]}
              result={<StatusLabel tone="need">風営法に該当する営業であれば原則必要</StatusLabel>}
            />
            <FlowRow
              title="AIイラスト・アニメ・3DCG"
              steps={[
                { icon: "ai", label: "AIがキャラクターを生成" },
                { icon: "avatar", label: "明らかに非実写の作品" },
                { icon: "shop", label: "販売" },
              ]}
              result={<StatusLabel tone="none">対象外と解する余地が大きい</StatusLabel>}
            />
          </div>
        </Figure>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">3-1. AIで架空の実写風モデルを生成する場合</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          特定の実在人物をモデルとせず、架空の成人の画像や動画を生成するケースです。実在する人物の撮影映像とは異なるため、風営法の規制対象に該当しないとする解釈も考えられます。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          ただし、実写と区別しにくい映像を継続販売する場合は、映像送信型性風俗特殊営業への該当性を所轄警察署に事前確認することが望ましいと考えます。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">3-2. 実在する人物の顔や身体をAIで加工する場合</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          実写写真・動画の顔を別の人物の顔に置き換えたり、身体の一部を加工したりする場合、加工後も実在する人物の撮影映像が基礎となっています。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          特に、実在する人物の身体や性的な行為を撮影した映像が加工後も提供される場合、AIを使用したことだけで規制対象から外れるとは考えにくいでしょう。風営法第2条第8項に該当する営業であれば、原則として届出が必要と考えられます。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">3-3. AIによるリアルタイム顔変換を利用してライブ配信する場合</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ライブ配信中のAI顔変換は、プライバシー保護等にも利用されます。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          画面上の顔が架空の人物であっても、実在する配信者の身体や行為が映像として配信される場合、風営法上の要件を満たす可能性があります。顔をアバターで隠す場合も同様です。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          なお、AI顔変換システムの提供会社と、そのシステムを利用して配信事業を営む事業者は区別する必要があります。単なるシステム提供は、通常、それだけで映像送信型性風俗特殊営業を営むとはいえません。ただし、コンテンツの販売・配信事業にも関与する場合には、実質的な営業主体が誰であるかを検討する必要があります。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          リアルタイムでの顔交換やアバターを用いた配信、AI配信システム提供会社の届出については、
          <Link href="/blog/ai-face-swap-avatar-live-streaming-fuei" className="text-violet-700 hover:underline">
            AI顔交換・アバターによるライブ配信に風営法の届出は必要？
          </Link>
          で解説しています。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">3-4. AIイラスト・アニメ・3DCGを販売する場合</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          架空のキャラクターを描いたイラスト、漫画、アニメーション、3DCGは、実写映像とは性質が異なります。従来の同人漫画やイラストとの共通性を考慮すると、明らかに非実写の創作物については、映像送信型性風俗特殊営業の対象外と解する余地が大きいと考えられます。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          ただし、写実性の高い3DCGや実在する人物の撮影映像を基礎として制作したコンテンツ等は、個別の検討が必要です。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">3-5. AI生成画像と実写画像を同じアカウントで販売する場合</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          警察庁の解釈運用基準では、ウェブサイト全体の構成や、特定のコンテンツに別料金を設定しているかといった事情も判断材料とされています。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          AI生成画像の販売が中心であっても、実写の成人向け映像の提供を独立した有料サービスとして行っている場合などは、届出が必要になる可能性があります。作品の名称やカテゴリーだけでなく、営業全体の実態を確認することが重要です。
        </p>

        {/* 判定図（補足） */}
        <Figure
          title="届出要否の判定図（補足）"
          note="2026年12月24日時点の公表情報に基づく実務上の整理。個別判断が必要です。"
        >
          <p className="mb-4 text-sm text-gray-600 leading-relaxed">
            上記の整理を、営業内容から順に確認する形でまとめると次のとおりです。
          </p>
          <DecisionSteps
            items={[
              {
                question: "風営法第2条第8項の内容・目的・営業要件を満たす可能性があるか",
                answers: [
                  { condition: "該当しないと考えられる", result: "原則として対象外。ただし他の法令は別途確認が必要。", tone: "none" },
                  { condition: "該当する可能性がある", result: "ステップ2へ。" },
                ],
              },
              {
                question: "実在する人物の撮影映像・身体・行為を提供映像に使用しているか",
                answers: [
                  { condition: "はい", result: "AI加工・顔交換でも原則として届出が必要と考えられる。", tone: "need" },
                  { condition: "いいえ", result: "ステップ3へ。" },
                ],
              },
              {
                question: "完全AI生成の実写風・高度に写実的な映像か",
                answers: [
                  { condition: "はい", result: "所轄警察署に事前確認。", tone: "case" },
                  { condition: "いいえ", result: "非実写の創作物は対象外と解する余地が大きいが、個別の営業実態を確認。", tone: "none" },
                ],
              },
            ]}
          />
        </Figure>
      </section>

      {/* sec4 */}
      <section id="sec4" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          4. AI生成の成人向けコンテンツに対応する主なプラットフォーム
        </h2>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">4-1. FanvueとmyfansのAI利用方針</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Fanvueは完全AI生成のモデルや実在人物のAI加工等を条件付きで認めています。AI使用の明示、本人確認、実在人物の同意等が必要です。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Fanvueを利用する場合のAIモデル運営ルールや、海外プラットフォームにおける届出実務については、
          <Link href="/blog/fanvue-ai-model-fuei" className="text-violet-700 hover:underline">
            Fanvue（ファンビュー）でAIモデルを運営する場合、風営法の届出は必要？
          </Link>
          で詳しく解説しています。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          国内のmyfansも完全AI生成の画像や動画を一律に禁止していませんが、第三者の権利侵害、なりすまし、未成年を想起させる内容等について制限を設けています。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          myfansではAIコンテンツガイドラインに加え、利用規約に届出に関する表明保証が定められています。詳しくは
          <Link href="/blog/myfans-ai-content-fuei" className="text-violet-700 hover:underline">
            myfansでAI生成画像・動画を販売する場合、風営法の届出は必要？
          </Link>
          をご覧ください。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">4-2. プラットフォームごとのAI利用制限</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          各プラットフォームの成人向けAIコンテンツに関する方針は、以下のとおりです。
        </p>

        <div className="my-10 md:my-12 overflow-x-auto">
          <table className="w-full text-sm md:text-base border-collapse">
            <thead>
              <tr className="bg-violet-50">
                <th className="border border-gray-200 px-3 py-2 text-left font-bold text-gray-800">プラットフォーム</th>
                <th className="border border-gray-200 px-3 py-2 text-left font-bold text-gray-800">AI生成コンテンツの取扱い</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  <a
                    href="https://help.fanvue.com/en/articles/9538738-ai-content-on-fanvue-what-s-allowed"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
                  >
                    Fanvue
                  </a>
                </td>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">完全AI生成を条件付きで許容</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  <a
                    href="https://support.myfans.jp/hc/ja/articles/17628506069263"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
                  >
                    myfans
                  </a>
                </td>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">完全AI生成を条件付きで許容</td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">OnlyFans</td>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  本人確認済みクリエイターを描写したAI加工コンテンツなどに制限
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  <a
                    href="https://help.fansly.com/en/articles/12315578-ai-generated-content-on-fansly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
                  >
                    Fansly
                  </a>
                </td>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">実写風AI生成コンテンツは禁止</td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  <a
                    href="https://support.patreon.com/hc/en-us/articles/34055590411789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
                  >
                    Patreon
                  </a>
                </td>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">非実写のAI生成作品などを条件付きで許容</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  <a
                    href="https://help.fantia.jp/guideline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
                  >
                    Fantia
                  </a>
                </td>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  限定コンテンツや販売商品の主要部分へのAI生成データ利用は原則禁止
                </td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  <a
                    href="https://fanbox.pixiv.help/hc/ja/articles/13239721816217"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
                  >
                    pixivFANBOX
                  </a>
                </td>
                <td className="border border-gray-200 px-3 py-2 align-top leading-relaxed">
                  制作過程の主要部分をAIで生成したコンテンツは禁止
                </td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 text-xs md:text-sm text-gray-500 leading-relaxed">
            ※各社の公式ガイドラインを2026年12月時点で確認した内容です。OnlyFansのみ公式規約の本文を直接確認できていないため、
            <a
              href="https://www.vox.com/culture/492604/ai-deepfake-gay-influencers-tiktok-thirst-traps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
            >
              同社広報担当者の発言を掲載した報道
            </a>
            を参照しています。規約は変更される場合があるため、各社でご確認ください。
          </p>
        </div>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">4-3. プラットフォームの規約と日本の風営法は別に判断する</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          プラットフォームがAI生成コンテンツを認めていても、日本の風営法上の届出が不要となるわけではありません。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          警察庁の解釈運用基準では、日本国内で映像送信型性風俗特殊営業を営む場合、映像の保存先となるサーバーの所在地は問わないとしています。海外プラットフォームを利用し、海外顧客を対象としていても、日本国内で営業を営んでいる場合は風営法の適用を検討する必要があります。
        </p>

        <RelatedArticles
          articles={[
            {
              slug: "fantia-fuei",
              title: "Fantia・MyFans・OnlyFansで動画販売するなら届出は必要？",
            },
          ]}
        />
      </section>

      <ConsultButtons lead="ご自身の営業が届出の対象になるか、必要書類や手続きの進め方について、行政書士がご相談を承ります。" />

      {/* sec5 */}
      <section id="sec5" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          5. AI生成のアダルト画像・動画の販売で注意すべきその他の法律
        </h2>

        <Figure title="風営法の届出とは別に確認すること">
          <CardGrid
            items={[
              { icon: "scale", title: "刑法第175条", body: "AI生成画像でも問題となり得る" },
              { icon: "face", title: "肖像権・プライバシー・名誉", body: "第三者の顔写真等の無断利用" },
              { icon: "copy", title: "著作権", body: "素材に使う写真・イラスト・映像" },
              { icon: "lock", title: "未成年者に関する描写", body: "法令と規約の双方で制限" },
            ]}
          />
        </Figure>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">5-1. 刑法第175条（わいせつ物頒布等）</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          刑法第175条は、わいせつな図画等の頒布や公然陳列に加え、電気通信によるわいせつな電磁的記録の頒布も処罰対象としています。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          2025年4月には、生成AIで制作したわいせつ画像をポスターにして販売した事案が摘発され、同月15日の内閣府特命担当大臣の記者会見で、既存法令に基づく検挙であることが説明されています。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          AI生成画像であっても、内容や提供方法によって刑法上の問題が生じ得ます。映像送信型性風俗特殊営業の届出を行ったとしても、個々のコンテンツの適法性が保証されるわけではありません。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">5-2. ディープフェイクと肖像権・プライバシー権</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          第三者の顔写真等を使い、本人の同意なく性的な画像・動画を制作・公開することは、肖像権、プライバシー、名誉等の侵害につながる可能性があります。著名人であっても容姿を自由に利用できるわけではありません。民法第709条に基づく損害賠償請求や、事案によっては刑法上の名誉毀損等が問題になることもあります。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">5-3. 著作権とAI生成コンテンツ</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          第三者の写真・イラスト・映像をAIによる加工や生成の素材に使う場合は、著作権にも注意が必要です。文化庁の「AIと著作権に関する考え方について」では、AI生成物の利用行為も既存著作物との類似性・依拠性等に基づき、著作権侵害の有無を判断する考え方が示されています。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">5-4. 未成年者に関する描写と法令・規約上の制限</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          実在する児童の画像を使用して性的なコンテンツを生成・加工する行為は、児童買春・児童ポルノ禁止法等の適用が問題となり得ます。Fanvueやmyfansでは架空の人物でも未成年に見える性的な描写を禁止しています。法令と規約の双方を確認し、未成年を想起させる性的コンテンツの制作・公開は避けるべきです。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          実在する出演者を起用する場合には、事業形態によってAV出演被害防止・救済法の適用も確認する必要があります。
        </p>

        <p className="text-sm text-gray-500 leading-relaxed mb-2">
          参照：
          <a
            href="https://laws.e-gov.go.jp/law/140AC0000000045"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            刑法（e-Gov法令検索）
          </a>
          、
          <a
            href="https://www.cao.go.jp/minister/2411_m_kiuchi/kaiken/20250415kaiken.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            内閣府・2025年4月15日記者会見
          </a>
          、
          <a
            href="https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            文化庁・AIと著作権について
          </a>
          、
          <a
            href="https://laws.e-gov.go.jp/law/411AC0100000052"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            児童買春・児童ポルノ禁止法（e-Gov法令検索）
          </a>
          、
          <a
            href="https://laws.e-gov.go.jp/law/129AC0000000089"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            民法（e-Gov法令検索）
          </a>
        </p>

        <RelatedArticles
          articles={[
            {
              slug: "adult-site-law",
              title: "個人でアダルトサイトを運営する場合の法律",
            },
            {
              slug: "video-fuuei-penalty",
              title: "映像送信型性風俗特殊営業の無届営業は違法？",
            },
          ]}
        />
      </section>

      {/* sec6 */}
      <section id="sec6" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          6. AIコンテンツの販売を始める前に確認すべきこと
        </h2>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">6-1. 事業内容とコンテンツの生成方法を整理する</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          届出の要否を確認する際には、次の事項を整理しておきましょう。
        </p>
        <ul className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 space-y-2 text-gray-700 leading-relaxed mb-4">
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>営業主体となる個人または法人</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>プラットフォームと営業に使用するURL</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>販売予定のコンテンツの内容</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>完全AI生成か、実写映像を加工したものか</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>特定の実在人物の画像や映像の使用の有無</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>月額課金、都度課金等の販売方法</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-violet-600 font-bold shrink-0" aria-hidden="true">☐</span>
            <span>営業の本拠となる事務所の所在地</span>
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          外観だけでは完全AI生成と実写加工を区別できない場合もあるため、制作方法を説明できるようにしておくことが重要です。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">6-2. 所轄警察署への事前相談</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          完全AI生成の実写風コンテンツなど法律上の評価が明確でない場合は、事業開始前に事務所所在地を管轄する警察署へ相談し、提供予定の映像の種類、生成・加工方法、営業の概要を説明して届出の要否を確認しましょう。
        </p>

        <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-3">6-3. 届出が必要と判断された場合の手続き</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          映像送信型性風俗特殊営業を営む場合には、風営法第31条の7および同法施行規則第58条に基づき、営業開始日の10日前までに届出を行う必要があります。
        </p>
        <Figure title="届出から営業開始までの流れ">
          <Steps
            items={[
              { title: "必要書類を準備" },
              { title: "管轄警察署に提出", body: "営業開始日の10日前まで" },
              { title: "営業開始" },
            ]}
          />
        </Figure>
        <p className="text-gray-700 leading-relaxed mb-4">
          主な必要書類は以下のとおりです。
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-gray-700 leading-relaxed mb-4">
          <li>映像送信型性風俗特殊営業営業開始届出書</li>
          <li>営業の方法を記載した書類</li>
          <li>事務所の使用権原を証明する書類</li>
          <li>住民票（本籍等の必要な記載があるもの）</li>
          <li>法人の場合は定款、登記事項証明書および役員全員の住民票等</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          必要書類は営業形態により異なります。複数のプラットフォームを利用する場合は、営業ごとの届出も確認しましょう。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          なないろ風営届出サポートでは、営業内容の整理から届出書類の作成、警察署への届出代理までサポートしています。届出代理は対応地域に条件があります。
        </p>

        <p className="text-sm text-gray-500 leading-relaxed mb-2">
          参照：
          <a
            href="https://laws.e-gov.go.jp/law/360M50400000001"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            風営法施行規則（e-Gov法令検索）
          </a>
          、
          <a
            href="https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/todokede.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
          >
            警視庁・性風俗関連特殊営業の届出
          </a>
        </p>

        <RelatedArticles
          articles={[
            {
              slug: "video-fuuei-notification",
              title: "映像送信型性風俗特殊営業の届出手順",
            },
            {
              slug: "fuei-police-jurisdiction",
              title: "届出先となる警察署の管轄",
            },
          ]}
        />
      </section>

      {/* sec7 よくある質問 */}
      <section id="sec7" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          7. AI生成コンテンツの販売と風営法に関するよくある質問
        </h2>

        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
              Q1. AI美女の画像を有料販売するだけでも風営法の届出は必要ですか？
            </h3>
            <Answer>
              画像販売であることだけで届出の要否は決まりません。画像の内容、生成方法、実在人物の使用の有無、営業実態等を踏まえて判断します。
            </Answer>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
              Q2. 全てAIで生成した架空の人物であれば届出は不要ですか？
            </h3>
            <Answer>
              完全AI生成の実写風画像に関する明示的な判断基準は確認できません。所轄警察署への事前確認をおすすめします。
            </Answer>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
              Q3. 顔だけAIで変換してライブ配信する場合、届出は必要ですか？
            </h3>
            <Answer>
              法の定義に該当する実写の性的映像を営業として配信する場合、顔をAIで変換していても原則として届出が必要と考えられます。
            </Answer>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
              Q4. 海外のAIコンテンツ販売サイトを利用する場合も届出は必要ですか？
            </h3>
            <Answer>
              日本国内で映像送信型性風俗特殊営業を営んでいる場合は、海外のプラットフォームを利用していても届出の対象となり得ます。
            </Answer>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 mb-3 pb-3 border-b border-gray-200">
              Q5. AI生成画像を無料で公開する場合も届出は必要ですか？
            </h3>
            <Answer>
              非営利の個人的な公開と、有料会員への誘導を伴う営業では評価が異なり得ます。無料という理由だけでなく、営業全体から判断する必要があります。
            </Answer>
          </div>
        </div>
      </section>

      {/* sec8 まとめ */}
      <section id="sec8" className="mb-12 scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 border-b-2 border-violet-200 pb-2">
          8. まとめ
        </h2>
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            AI生成の成人向け画像・動画の販売では、生成方法、映像の内容、営業実態から風営法の適用を検討する必要があります。特に完全AI生成の実写風コンテンツは、公表資料だけでは判断が難しい場合があります。
          </p>
          <p className="text-gray-700 leading-relaxed">
            <Link href="/" className="text-violet-700 hover:underline">なないろ風営届出サポート</Link>
            では、映像送信型性風俗特殊営業のご相談や届出支援に、経験豊富な2名の行政書士が対応します。お気軽にご相談ください。
          </p>
        </div>
      </section>

      <RelatedArticles
        articles={[
          { slug: "adult-streaming-law", title: "アダルト動画配信は風営法の届出が必要？知らないと違法になるケース" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
