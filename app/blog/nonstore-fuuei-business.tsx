// app/blog/nonstore-fuuei-business.tsx
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import RelatedArticles from "../components/RelatedArticles";
import ConsultButtons from "../components/ConsultButtons";
import Image from "next/image";

export const meta: PostMeta = {
  slug: "nonstore-fuuei-business",
  title: "無店舗型性風俗特殊営業とは？デリヘル・派遣型サービスの届出手続きを行政書士がわかりやすく解説",
  description:
    "無店舗型性風俗特殊営業とは何かを行政書士がわかりやすく解説。デリヘル・派遣型サービスの届出手続き、必要書類、事務所・受付所の注意点、無届営業のリスクまで開業前に知っておきたいポイントを整理します。",
  keywords: [
    "無店舗型性風俗特殊営業",
    "デリヘル 届出",
    "派遣型 風営法",
    "風営法 届出",
    "性風俗特殊営業 行政書士",
    "デリヘル 開業",
    "無店舗型 必要書類",
    "行政書士",
  ],
  robots: "index, follow",
  publishedTime: "2026-03-30T00:00:00+09:00",
  modifiedTime: "2026-03-30T00:00:00+09:00",
  ogImage: "/nonstore-fuuei-business-eyecatch.jpg",
  isPublished: true,
  cat: "制度の基礎",
  date: "2026-03-30",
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
          <li>無店舗型性風俗特殊営業の法律上の定義とデリヘル等との関係</li>
          <li>届出が必要になるケースと個人・法人別の注意点</li>
          <li>事務所・受付所の設計で押さえるべき実務ポイント</li>
          <li>無届で始めるリスクと行政書士に依頼するメリット</li>
        </ul>
      </div>

      {/* 目次 */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl mb-8 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-violet-800 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">無店舗型性風俗特殊営業とは</a></li>
          <li><a href="#sec2" className="hover:underline">どんな人が届出を検討すべきか</a></li>
          <li><a href="#sec3" className="hover:underline">無店舗型性風俗特殊営業は許可ではなく届出</a></li>
          <li><a href="#sec4" className="hover:underline">届出に必要な主な書類</a></li>
          <li><a href="#sec5" className="hover:underline">実務でよくある悩み</a></li>
          <li><a href="#sec6" className="hover:underline">無届で始めるリスク</a></li>
          <li><a href="#sec7" className="hover:underline">行政書士に依頼するメリット</a></li>
          <li><a href="#sec8" className="hover:underline">まとめ</a></li>
        </ol>
      </div>

      {/* リード文 */}
      <div className="space-y-4 text-gray-700 leading-relaxed mb-10">
        <p>
          デリヘルや派遣型ファッションヘルスのように、店舗で接客するのではなく、利用者の指定する場所へスタッフを派遣してサービスを提供する営業を始めようとすると、「これは風営法上どの営業に当たるのか」「許可なのか届出なのか」「事務所だけあれば始められるのか」といった疑問を持つ方が多いです。名称だけでは分かりにくいものの、こうした営業は風営法上「無店舗型性風俗特殊営業」に当たる可能性があります。風営法は、無店舗型性風俗特殊営業を独立した営業類型として定めており、適切な届出を前提に営業する仕組みを採っています。
        </p>
        <p>
          また、警察庁の公表資料では、性風俗関連特殊営業のうち、無店舗型性風俗特殊営業は近年も増加傾向にあります。令和2年の21,837件から令和6年には22,761件となっており、店舗型性風俗特殊営業が減少傾向にあるのと対照的です。つまり、この分野は昔からある業態である一方、現在でも実務需要が大きく、届出や法務対応の重要性が高い分野だといえます。
        </p>
        <p>
          そこで本記事では、無店舗型性風俗特殊営業とは何か、どのようなケースで届出が必要になるのか、必要書類や実務上の注意点は何かを、行政書士の視点から分かりやすく整理して解説します。これから開業したい方はもちろん、すでに営業準備を進めている方にも、そのまま確認資料として使えるようにまとめています。
        </p>
      </div>

      <div className="space-y-12 text-gray-700 leading-relaxed">

        {/* sec1 */}
        <section id="sec1" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            1. 無店舗型性風俗特殊営業とは
          </h2>

          <div className="my-10">
            <Image
              src="/images/sample/mutenpode_1.jpg"
              alt="無店舗型性風俗特殊営業の典型例であるデリヘル・派遣型サービスのイメージ（ホテルや自宅へスタッフを派遣する仕組み）"
              width={853}
              height={471}
              className="w-[85%] mx-auto h-auto rounded-lg"
            />
          </div>

          <h3 className="font-bold text-gray-900 mb-2">1-1. 風営法上の定義</h3>
          <div className="space-y-4 mb-6">
            <p>
              風営法は、無店舗型性風俗特殊営業を第2条第7項で定めており、大きく2つの類型があります。ひとつは、性的好奇心に応じて客に接する役務を提供する者を人の住居や宿泊施設などに派遣する営業、いわゆる派遣型ファッションヘルス等です。もうひとつは、アダルトビデオ等を販売・頒布する通信販売型の営業です。一般に「デリヘル」の相談で問題になるのは前者の1号営業です。
            </p>
            <p>
              ここで重要なのは、「店舗がないから自由に始められる営業」ではないという点です。むしろ、店舗がないからこそ、受付をどこで行うのか、事務所はどこか、スタッフはどこから派遣されるのか、利用者をどこに案内するのかといった点が法的に重要になります。無店舗型という名称から簡単に見えるかもしれませんが、実際には届出実務で確認すべき事項は少なくありません。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">1-2. 「無店舗型」の意味</h3>
          <div className="space-y-4 mb-6">
            <p>
              「無店舗型」とは、利用者がサービス提供を受けるために店舗へ来る形ではないという意味です。警察庁の解釈基準でも、客に接する役務を提供する者を、人の住居や宿泊施設等へ派遣する営業が前提になっています。つまり、サービス提供の現場が店内ではなく、客の指定場所になることが特徴です。
            </p>
            <p>
              ただし、ここで注意したいのは、「店舗がない」ことと「事務所がいらない」ことは別だという点です。営業上の本拠となる事務所、事務連絡を行う場所、従業者管理や顧客対応を行う場所などは、届出実務上きちんと整理する必要があります。無店舗型営業を始めたい方が最初につまずきやすいのは、まさにこの点です。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">1-3. どのような業態が典型例か</h3>
          <div className="space-y-4">
            <p>
              典型例としてまず挙げられるのは、デリヘル、派遣型ファッションヘルス、出張型サービスなどです。利用者から依頼を受け、スタッフをホテルや自宅等へ派遣する形は、まさに無店舗型性風俗特殊営業の中心的な業態です。また、広告や受付だけを行う場所を持ち、実際の役務提供は別の場所で行うケースも、この類型を検討することになります。
            </p>
            <p>
              一方で、「単なるマッチングサイトだから関係ない」「受付だけなので対象外では」と考える方もいますが、実際には営業の実態全体で判断されます。どこで依頼を受け、誰がスタッフを手配し、どこでサービスが提供されるのかを総合して見る必要があるため、表面的な名称だけでは決まりません。
            </p>
          </div>
        </section>

        {/* sec2 */}
        <section id="sec2" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            2. どんな人が届出を検討すべきか
          </h2>

          <h3 className="font-bold text-gray-900 mb-2">2-1. デリヘルを開業したい人</h3>
          <div className="space-y-4 mb-6">
            <p>
              もっとも分かりやすいのは、デリヘルを新規開業したい方です。スタッフを派遣して役務を提供する以上、風営法上の無店舗型性風俗特殊営業に当たる可能性が高く、営業開始前の届出が問題になります。特に、屋号だけ先に決めて広告や求人を出そうとしている段階でも、法務面の準備を後回しにすると、開始スケジュール全体が崩れるおそれがあります。
            </p>
            <p>
              開業時は、広告、求人、受付回線、事務所契約、ウェブサイト、写真素材、決済導線などやることが多く、届出は後回しにされがちです。しかし、届出は開業の土台です。ここを曖昧にしたまま動き出すと、広告やスタッフ採用の準備をしていても、肝心の営業開始が適法に行えないという事態になりかねません。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">2-2. 派遣型サービスを法人で始めたい人</h3>
          <div className="space-y-4 mb-6">
            <p>
              個人ではなく法人でデリヘル等を立ち上げるケースでも、当然ながら無店舗型性風俗特殊営業の届出が問題になります。法人の場合は、届出書本体だけでなく、定款、法人登記事項証明書、役員の住民票など、個人より準備すべき書類が増えます。警視庁の案内でも、法人の場合の添付資料が明示されています。
            </p>
            <p>
              また、別事業で使っている法人を流用する場合には、定款目的や事業実態との整合も確認した方が安全です。単に法人格があるから届出できるというものではなく、代表者、役員構成、事務所使用権原など、全体として整っていることが重要です。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">2-3. 受付所や事務所だけ用意して始めようとしている人</h3>
          <div className="space-y-4">
            <p>
              「お店は持たないが、受付所や電話受付の場所だけを借りて営業したい」という相談も少なくありません。しかし、警察庁の解釈基準では、客の依頼を受ける施設が受付所に該当する場合、その受付所には独自の規制が及ぶことが示されています。つまり、店舗型でないからといって、場所に関する法規制がなくなるわけではありません。
            </p>
            <p>
              そのため、受付所を置くのか、単なる事務所とするのか、客を来訪させるのか否か、といった設計は非常に重要です。事務所選びの段階で判断を誤ると、後から契約や運営方法を見直さなければならなくなる可能性があります。
            </p>
          </div>
        </section>

        {/* sec3 */}
        <section id="sec3" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            3. 無店舗型性風俗特殊営業は許可ではなく届出
          </h2>

          <h3 className="font-bold text-gray-900 mb-2">3-1. 許可制ではなく届出制</h3>
          <div className="space-y-4 mb-6">
            <p>
              無店舗型性風俗特殊営業は、風俗営業のような許可制ではなく、届出制です。風営法はこの類型について営業開始届出を前提とした制度を設けており、警視庁でも無店舗型性風俗特殊営業営業開始届出書の様式を公開しています。
            </p>
            <p>
              ただし、「届出だから軽い」という理解は誤りです。届出制であっても、営業の方法、事務所の権原、届出者の属性、法人資料などをきちんと整える必要があります。書類が出せればよいのではなく、営業実態に合った内容で提出できるかが重要です。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">3-2. なぜ開始前の準備が重要なのか</h3>
          <div className="space-y-4">
            <p>
              届出に必要な書類は、役所でその日にすべてそろうものばかりではありません。住民票、賃貸借契約書、使用承諾書、登記事項証明書、定款など、収集に時間がかかる資料もあります。また、どの場所を事務所にするか、客の依頼を受ける導線をどうするかなど、書類作成以前に決めるべき事項も多いです。
            </p>
            <p>
              とくに、開業日や求人開始日を先に決めてしまっている場合、法務面の調整が追いつかず、全体スケジュールが崩れることがあります。集客や採用を急ぎたいときほど、先に届出実務を固める方が結局は効率的です。
            </p>
          </div>
        </section>

        {/* sec4 */}
        <section id="sec4" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            4. 届出に必要な主な書類
          </h2>

          <div className="my-10">
            <Image
              src="/images/sample/mutenpode_2.jpg"
              alt="無店舗型性風俗特殊営業の届出に必要な主な書類一覧（営業開始届出書・住民票・事務所書類・法人書類など）"
              width={841}
              height={472}
              className="w-[85%] mx-auto h-auto rounded-lg"
            />
          </div>

          <h3 className="font-bold text-gray-900 mb-2">4-1. 基本書類</h3>
          <div className="space-y-4 mb-6">
            <p>
              警視庁の案内によると、無店舗型性風俗特殊営業の届出には、営業開始届出書、営業の方法を記載した書類、事務所の使用について権原を有することを疎明する書類、住民票が必要です。法人の場合は、さらに定款、法人登記事項証明書、役員全員の住民票が必要とされています。
            </p>
            <p>
              この一覧だけを見ると単純に見えるかもしれませんが、実務上は「どの書類で足りるか」「どの名義で整えるか」「内容の整合があるか」が重要です。とくに営業の方法をどう記載するかは、営業実態の理解がないと難しい部分です。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">4-2. 事務所の使用権原に関する書類</h3>
          <div className="space-y-4 mb-6">
            <p>
              届出実務で特に注意したいのが、事務所の使用権原です。警視庁は例として、使用承諾書、賃貸契約書の写し、建物に係る登記事項証明書などを挙げています。つまり、単に住所があるだけでは足りず、その場所を届出上の事務所として使えることを示す必要があります。
            </p>
            <p>
              ここでは、賃貸物件の契約内容が居住用限定になっていないか、オーナーや管理会社との関係に問題がないか、書類上の所在地と実際の運営場所が矛盾していないかが重要になります。事務所選びは、賃料だけで決めるのではなく、届出に使えるかどうかまで含めて判断すべきです。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">4-3. 法人で進める場合の追加注意点</h3>
          <div className="space-y-4">
            <p>
              法人で進める場合は、添付書類が増えるだけでなく、内部体制も見直しておく必要があります。代表者や役員に変更予定があるのか、定款の目的が現状の営業と整合しているか、登記上の本店所在地と届出上の事務所の関係をどう整理するかなど、個人より検討事項が増えます。
            </p>
            <p>
              また、開業段階では「とりあえず法人で始めて、細かいことは後から調整する」となりがちですが、風営法分野では初期設計のズレが後で手間になります。最初に整理しておくことで、変更届や追加説明の負担を減らしやすくなります。
            </p>
          </div>
        </section>

        <ConsultButtons lead="ご自身の営業が届出の対象になるか、必要書類や手続きの進め方について、行政書士がご相談を承ります。" />

        {/* sec5 */}
        <section id="sec5" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            5. 実務でよくある悩み
          </h2>

          <h3 className="font-bold text-gray-900 mb-2">5-1. デリヘルと無店舗型性風俗特殊営業の違いが分からない</h3>
          <div className="space-y-4 mb-6">
            <p>
              よくあるのが、「デリヘルという業態名は知っているが、法律上は何に当たるのか分からない」という悩みです。実際には、一般的なデリヘルは無店舗型性風俗特殊営業1号営業として整理されることが多く、日常用語と法律用語のズレが混乱の原因になっています。
            </p>
            <p>
              そのため、ネットで「デリヘル 開業」と調べるだけでは法的な全体像がつかみにくいことがあります。法律上どの類型に当たるかを最初に押さえておくと、その後に必要な届出や規制も理解しやすくなります。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">5-2. 受付所を置いてよいのか分からない</h3>
          <div className="space-y-4 mb-6">
            <p>
              無店舗型営業では、受付所の扱いが実務上の重要論点です。警察庁の解釈基準でも、客が来訪する施設で依頼を受ける場合、その施設は受付所に該当し、受付所に対する規制を受けることが示されています。
            </p>
            <p>
              つまり、「電話受付だけだから大丈夫」「小さな部屋なので店舗ではない」と単純には言えません。客を来訪させるかどうか、依頼をどこで受けるかという設計次第で、法的な扱いが変わることがあります。この点は物件契約前に確認しておいた方が安全です。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">5-3. どの場所を事務所にすべきか迷う</h3>
          <div className="space-y-4">
            <p>
              無店舗型営業では、サービス提供場所が流動的だからこそ、逆に「どこを本拠事務所とするか」が重要です。自宅を使うのか、賃貸事務所を借りるのか、レンタルオフィス的な形を検討するのかによって、書類の整え方やリスクが変わります。
            </p>
            <p>
              単に住所を用意するだけでなく、事務所としての使用権原、契約内容、運営実態まで含めて整合が取れていることが望ましいです。ここを曖昧にしたまま始めると、後から契約や書類を見直す必要が出ることがあります。
            </p>
          </div>
        </section>

        {/* sec6 */}
        <section id="sec6" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            6. 無届で始めるリスク
          </h2>

          <h3 className="font-bold text-gray-900 mb-2">6-1. 無届営業を軽く見ないこと</h3>
          <div className="space-y-4 mb-6">
            <p>
              無店舗型性風俗特殊営業は届出制ですが、だからといって無届で始めてよいわけではありません。風営法は営業開始届出、変更届出、廃止届出の仕組みを設けており、警視庁も各種届出の案内をしています。適法に営業を始めるには、最初からこの制度に沿って動くことが前提です。
            </p>
            <p>
              「まず営業して、後から整えればよい」という発想は危険です。開業直後は集客や採用に意識が向きやすいですが、法務面の土台が不安定なままだと、後から修正コストが大きくなります。
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <p className="text-sm md:text-base font-bold text-amber-800 mb-1">注意</p>
            <p className="text-sm md:text-base text-amber-700">
              無店舗型性風俗特殊営業を無届で行った場合、風営法違反として罰則の対象になります。事業を長く続けるためにも、開始前の届出を軽視しないことが重要です。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">6-2. 事業の信用にも影響する</h3>
          <div className="space-y-4">
            <p>
              無届の問題は、単なる警察対応だけで終わるとは限りません。法人化、外部業者との契約、広告出稿、決済導入、ウェブ制作会社との連携など、事業を広げる過程では、営業の適法性や事務所の整合性が問われる場面があります。そこが曖昧だと、事業全体の信用に影響する可能性があります。
            </p>
            <p>
              長く安定して運営したいのであれば、集客施策より前に、まず法務面を整えるという順序が大切です。営業開始時の判断が、その後の経営のしやすさを左右します。
            </p>
          </div>
        </section>

        {/* sec7 */}
        <section id="sec7" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            7. 行政書士に依頼するメリット
          </h2>

          <h3 className="font-bold text-gray-900 mb-2">7-1. そもそも届出が必要かから相談できる</h3>
          <div className="space-y-4 mb-6">
            <p>
              行政書士に相談するメリットは、書類を作ることだけではありません。自分の事業スキームが無店舗型性風俗特殊営業に当たるのか、受付所に関する規制が問題になるのか、個人と法人のどちらで進めるべきかなど、前提の整理から相談できます。
            </p>
            <p>
              とくに新規開業の段階では、まだ事務所や導線の設計を修正しやすいため、早めに相談する意味が大きいです。最初に全体像を整理しておけば、後から無理のある修正をしなくて済みます。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">7-2. 必要書類の抜け漏れを防ぎやすい</h3>
          <div className="space-y-4 mb-6">
            <p>
              警視庁が公表している必要書類を見ても分かるとおり、この届出ではそろえるべき資料が複数あります。自力で進めると、途中で不足に気づいたり、事務所資料の整合が取れていなかったりすることがあります。最初から一覧で整理して進めることで、手戻りを減らしやすくなります。
            </p>
            <p>
              また、書類の有無だけでなく、「その資料で足りるのか」「営業実態と合っているのか」という判断も重要です。こうした実務判断は、単なるひな形入力ではカバーしにくい部分です。
            </p>
          </div>

          <h3 className="font-bold text-gray-900 mb-2">7-3. 開業スケジュールを組みやすい</h3>
          <div className="space-y-4">
            <p>
              開業時は、求人、ホームページ、広告、電話、写真、スタッフ管理など、多くの準備が同時進行になります。だからこそ、法務面を別軸で確実に進められることには意味があります。届出の要否や必要書類を先に整理しておくことで、営業開始までの見通しが立てやすくなります。
            </p>
            <p>
              集客を急ぎたい事業ほど、土台を急いで雑に作るのではなく、法務面から順に固めた方が結果的に早いです。行政書士に依頼する価値は、まさにこの「開業全体の流れを整えやすいこと」にあります。
            </p>
          </div>
        </section>

        {/* sec8 */}
        <section id="sec8" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-600 pl-3 mb-6">
            8. まとめ
          </h2>
          <div className="space-y-4">
            <p>
              無店舗型性風俗特殊営業とは、店舗で接客するのではなく、スタッフを人の住居や宿泊施設等に派遣して役務を提供する営業や、アダルトビデオ等の通信販売型営業を指す、風営法上の営業類型です。デリヘルや派遣型サービスの開業では、この類型に当たるかどうかの確認が出発点になります。
            </p>
            <p>
              また、無店舗型だからといって法規制が軽いわけではなく、事務所の使用権原、受付所の設計、営業方法の整理、法人書類の整備など、届出実務では確認すべき点が多くあります。警察庁や警視庁の資料を見ても、無店舗型性風俗特殊営業は明確に制度化されており、現在も届出件数が増加している分野です。
            </p>
            <p>
              デリヘルや派遣型サービスを適法に始めたい方、受付所や事務所の設計に不安がある方、個人と法人のどちらで進めるべきか迷っている方は、営業開始前に全体像を整理しておくことが重要です。最初の届出対応をきちんと行うことが、その後の集客、採用、運営のしやすさにもつながります。必要な準備を見落とさず、土台から整えて開業を進めることを推奨します。
            </p>
          </div>
        </section>

      </div>

      <RelatedArticles
        articles={[
          { slug: "nonstore-fuuei-notification", title: "無店舗型性風俗特殊営業の届出方法｜警察署への申請から営業開始までの流れ" },
          { slug: "delivery-tenpo-business-examples", title: "無店舗型性風俗特殊営業の届出が必要になるサービス例【知らないと違法】" },
          { slug: "kosai-club-todokede", title: "交際クラブの開業に届出は必要？東京都の条例を行政書士が解説" },
          { slug: "office-requirement", title: "レンタルオフィスでも届出できる？風営法の事務所要件を行政書士が解説" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
