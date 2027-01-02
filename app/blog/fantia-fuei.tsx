// app/blog/fantia-fuei.tsx
import type { PostMeta } from "./index";
import AuthorBlock from "../components/AuthorBlock";
import Breadcrumb from "../components/Breadcrumb";
import RelatedArticles from "../components/RelatedArticles";
import ConsultButtons from "../components/ConsultButtons";
import Image from "next/image";
import Link from "next/link";

export const meta: PostMeta = {
  slug: "fantia-fuei",
  title: "Fantia・MyFans・OnlyFansで動画販売するなら届出は必要？風営法を行政書士が解説",
  description:
    "Fantia・MyFans・OnlyFansで動画販売する場合に風営法の届出が必要かを行政書士がわかりやすく解説。映像送信型性風俗特殊営業に当たるケース、判断ポイント、必要書類、個人クリエイターが注意すべき実務上の論点を整理します。",
  keywords: [
    "Fantia 風営法",
    "OnlyFans 届出",
    "MyFans 風営法",
    "映像送信型性風俗特殊営業 プラットフォーム",
    "動画販売 届出",
    "風営法 個人クリエイター",
    "行政書士",
  ],
  robots: "index, follow",
  publishedTime: "2026-04-09T00:00:00+09:00",
  modifiedTime: "2026-04-09T00:00:00+09:00",
  ogImage: "/fantia-fuei-eyecatch.jpg",
  isPublished: true,
  cat: "届出手続き",
  date: "2026-04-09",
  faqs: [
    {
      question: "OnlyFansを使っているだけでも風営法の届出が必要ですか？",
      answer: "プラットフォーム名だけで届出の要否は決まりません。販売しているコンテンツの内容、営業の中心が性的映像提供にあるかどうかが判断の出発点です。",
    },
    {
      question: "個人クリエイターでも届出が必要になることがありますか？",
      answer: "あります。個人か法人かではなく、有料で性的映像を継続提供する営業実態があるかどうかが重要です。",
    },
    {
      question: "静止画販売でも届出対象になりますか？",
      answer: "警察庁の解釈運用基準では「映像」に静止画も含まれるとされています。動画でないことだけを理由に対象外とは言えません。",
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

      <ConsultButtons />

      {/* この記事でわかること */}
      <div className="bg-violet-50 border-l-4 border-violet-600 rounded-xl p-4 md:p-6 mb-8">
        <p className="font-bold text-lg text-violet-700 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-base text-gray-700 list-disc pl-5">
          <li>Fantia・MyFans・OnlyFans利用でも届出が必要になるケースとその理由</li>
          <li>「専ら」「映像」など法律上の定義と実務的な判断ポイント</li>
          <li>届出が不要と考えやすいケースと注意点</li>
          <li>迷ったときに確認すべき3つのポイントと行政書士への相談目安</li>
        </ul>
      </div>

      {/* 目次 */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl mb-10 p-4 md:p-6">
        <h2 className="font-bold text-lg mb-3">目次</h2>
        <ol className="space-y-1.5 text-base text-gray-900 list-decimal pl-5">
          <li><a href="#sec1" className="hover:underline">プラットフォームを使っていても届出が必要になることがある</a></li>
          <li><a href="#sec2" className="hover:underline">風営法で問題になる「映像送信型性風俗特殊営業」とは何か</a></li>
          <li><a href="#sec3" className="hover:underline">届出が必要になりやすいケース</a></li>
          <li><a href="#sec4" className="hover:underline">届出が不要と考えやすいケースと注意点</a></li>
          <li><a href="#sec5" className="hover:underline">届出が必要か迷ったときに確認すべきポイント</a></li>
          <li><a href="#sec6" className="hover:underline">届出が必要な場合の基本的な流れ</a></li>
          <li><a href="#sec7" className="hover:underline">行政書士に相談した方がよいケース</a></li>
          <li><a href="#sec8" className="hover:underline">まとめ</a></li>
        </ol>
      </div>

      <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-10">

        {/* リード文 */}
        <p>
          Fantia、MyFans、OnlyFansのようなプラットフォームを使って動画や画像を販売しようとすると、「自分のような個人クリエイターでも風営法の届出が必要なのか」「プラットフォームを借りているだけなら不要ではないか」と疑問に感じる方は多いです。特に、独自サイトではなく既存サービス上で販売する場合は、店舗を持つわけでもなく、事業者らしい実感が薄いため、法的な線引きが見えにくくなりがちです。
        </p>
        <p>
          しかし、風営法では、インターネット等を通じて性的な映像を見せる営業について、「映像送信型性風俗特殊営業」という類型を設けています。警察庁の解釈運用基準では、性的な行為を表す場面又は衣服を脱いだ人の姿態の映像を、「専ら」「性的好奇心をそそるため」に見せる営業がこれに当たり、静止画だけでなく動画も含まれると整理されています。また、警視庁は映像送信型性風俗特殊営業について「ホームページごとの届出」と案内しており、届出に必要な書類として営業開始届出書、営業の方法を記載した書類、事務所の使用権原資料、住民票などを公表しています。
        </p>
        <p>
          そこで本記事では、Fantia・MyFans・OnlyFansのようなプラットフォームで動画販売をする場合に、どのようなケースで風営法上の届出が問題になるのか、届出が必要になりやすい場面、不要と考えやすい場面、そして迷ったときに何を確認すべきかを、行政書士の視点から解説します。
        </p>

        {/* Section 1 */}
        <section id="sec1">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            1. まず結論　プラットフォームを使っていても届出が必要になることがある
          </h2>
          <div className="my-10">
            <Image
              src="/images/sample/fantia_1.jpg"
              alt="Fantia・MyFans・OnlyFansでの動画販売が映像送信型性風俗特殊営業として届出が必要になることがある理由"
              width={910}
              height={432}
              className="w-[85%] mx-auto h-auto rounded-lg"
            />
          </div>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">1-1. 使っているサービス名だけでは決まらない</h3>
          <p>
            最初に結論を述べると、Fantia、MyFans、OnlyFansを使っているという事実だけで、届出の要否が一律に決まるわけではありません。重要なのはサービス名ではなく、どのような内容の映像を、どのような形で、継続的な営業として顧客に提供しているかです。風営法上の映像送信型性風俗特殊営業は、営業の実態に着目して判断されるため、「Fantiaだから必要」「OnlyFansだから不要」のような単純な整理にはなりません。
          </p>
          <p className="mt-3">
            この点は、ユーザーが一番誤解しやすいところです。実際には、同じプラットフォームを使っていても、投稿内容が一般的なグラビアや作品紹介にとどまるケースと、性的行為や裸体映像を有料で継続提供しているケースでは、法的な評価が変わり得ます。したがって、まず見るべきは「どのプラットフォームか」ではなく、「何を売っているのか」「どう売っているのか」です。
          </p>
          <p className="mt-3">
            生成AIを利用した画像・動画の販売については、完全AI生成と実写加工とで法的評価が異なる場合があります。プラットフォームごとのAI利用方針の違いも含め、詳しくは
            <Link href="/blog/ai-generated-content-fuei" className="text-violet-700 hover:underline">
              AI生成のアダルト画像・動画の販売に風営法の届出は必要？
            </Link>
            をご覧ください。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">1-2. 外部プラットフォームを借りているだけでも対象外とは限らない</h3>
          <p>
            「自分は独自サイトを持っていないし、既存のプラットフォームを借りているだけだから、届出は不要ではないか」と考える方も多いです。しかし、警視庁は映像送信型性風俗特殊営業について「ホームページごとの届出」と明示しており、警察庁の解釈運用基準でも、ホームページの一部セクションで性的映像を見せる場合の考え方が示されています。これは、インターネット上の営業について、実際の提供ページや営業実態を見て判断する発想が前提になっていることを意味します。
          </p>
          <p className="mt-3">
            つまり、「プラットフォームを借りているだけ」という形式よりも、そのページやアカウントを通じて、誰が、どのような営業をしているのかが重要です。自分のアカウントで有料会員を募り、性的コンテンツを継続提供しているなら、独自ドメインでなくても、営業実態として問題になる可能性があります。
          </p>
          <p className="mt-3">
            AI生成コンテンツを扱う海外サービスのFanvueについては、公式規約や風営法上の届出実務に固有の論点があります。詳しくは
            <Link href="/blog/fanvue-ai-model-fuei" className="text-violet-700 hover:underline">
              FanvueのAIモデル運営と風営法の届出
            </Link>
            をご参照ください。
          </p>
          <p className="mt-3">
            myfansでAI生成コンテンツを販売する場合は、風営法上の届出要否と同サービスの利用規約における登録条件を分けて確認する必要があります。詳しくは
            <Link href="/blog/myfans-ai-content-fuei" className="text-violet-700 hover:underline">
              myfansでAI生成画像・動画を販売する場合、風営法の届出は必要？
            </Link>
            をご覧ください。myfansで届出番号や書類の提出を求められた場合の対応は、
            <Link href="/blog/myfans-fuei-notification-number" className="text-violet-700 hover:underline">
              myfansの届出番号の確認方法と提出時の注意点
            </Link>
            で解説しています。
          </p>
        </section>

        {/* Section 2 */}
        <section id="sec2">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            2. 風営法で問題になる「映像送信型性風俗特殊営業」とは何か
          </h2>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">2-1. 法律上の定義</h3>
          <p>
            風営法は、「専ら、性的好奇心をそそるため、性的な行為を表す場面又は衣服を脱いだ人の姿態の映像を見せる営業」であって、電気通信設備を用いてその映像を伝達するものを、映像送信型性風俗特殊営業として位置づけています。警察庁の解釈運用基準でも、自慰行為、性交、性交類似行為などを行っている人の様子や光景が「性的な行為を表す場面」に当たり、「映像」には静止画だけでなく動画も含まれると説明されています。
          </p>
          <p className="mt-3">
            この定義から分かるのは、法の関心が「ネット販売かどうか」そのものではなく、「性的映像を通信により顧客へ見せる営業かどうか」にあるということです。したがって、動画販売、サブスク配信、会員限定閲覧、都度課金の閲覧など、名称や販売方法が違っても、実態がこの定義に当てはまるなら検討対象になります。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">2-2. 「専ら」の判断がポイントになる</h3>
          <p>
            映像送信型性風俗特殊営業の定義で見落とされやすいのが、「専ら」という文言です。警察庁の解釈運用基準は、「専ら」に当たるかどうかは営業者の意図と営業の実態を踏まえて判断するとしています。さらに、ホームページの一部で性的映像を見せている場合についても、全体の構成や見せ方を踏まえて判断する考え方が示されています。
          </p>
          <p className="mt-3">
            このため、一般向け作品紹介の一部に偶発的に成人向け表現がある程度なのか、あるいは会員課金の中心商品が性的映像なのかで、評価が変わり得ます。「少しでも肌の露出があれば即届出」という単純な話ではありませんが、逆に「他の投稿もあるから大丈夫」とも言い切れません。営業の中心が何かを見られると考えた方がよいです。
          </p>
        </section>

        {/* Section 3 */}
        <section id="sec3">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            3. Fantia・MyFans・OnlyFansで届出が必要になりやすいケース
          </h2>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">3-1. 有料会員向けに性的映像を継続提供しているケース</h3>
          <p>
            もっとも典型的なのは、有料会員や購入者に対して、性的な行為を表す場面や裸体映像を継続的に提供しているケースです。月額プラン、定期購読、投稿課金、都度販売など形式はさまざまでも、営業として継続的に顧客へ性的映像を見せているなら、映像送信型性風俗特殊営業の定義に接近します。
          </p>
          <p className="mt-3">
            ここで大事なのは、個人の副業か、本格的な事業かという主観的な感覚ではなく、顧客から見て有料コンテンツ提供ビジネスとして成立しているかです。毎月会員を募り、販売ページを整え、継続収益を得ているなら、営業性は強く評価されやすいです。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">3-2. プラットフォーム上のアカウントが実質的に「営業ページ」になっているケース</h3>
          <p>
            警視庁が「ホームページごとの届出」としていることからも分かるように、実務上は、どのページやアカウントを通じて営業しているのかが重要です。FantiaやOnlyFansなどのアカウントが、単なるプロフィールではなく、有料コンテンツ販売の中心導線になっている場合、そのアカウント自体が営業の中核として見られやすくなります。
          </p>
          <p className="mt-3">
            たとえば、SNSからプラットフォームの会員ページへ誘導し、そこから動画閲覧や購入につなげている場合、実質的にはそのページで営業が行われています。このような構造であれば、「自分のホームページではないから対象外」と切り分けるのは難しいことがあります。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">3-3. 個人ではなく法人・チームで運営しているケース</h3>
          <p>
            個人で活動している場合でも届出が問題になることはありますが、法人、制作チーム、マネジメント事務所などが関与しているケースでは、より営業性が明確になりやすいです。風営法上、法人で届出する場合には、定款、法人登記事項証明書、役員全員の住民票も必要とされており、制度としても法人運営が想定されています。
          </p>
          <p className="mt-3">
            つまり、「個人クリエイターだから大丈夫」というより、むしろ組織的に販売しているなら、より法務整理を急ぐべきです。出演者本人が前面に出ていても、裏で法人が運営しているなら、名義や営業主体の整理は必須になります。
          </p>
        </section>

        {/* Section 4 */}
        <section id="sec4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            4. 届出が不要と考えやすいケースと、その注意点
          </h2>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">4-1. 一般的な創作活動や成人向けに至らない表現</h3>
          <p>
            一方で、FantiaやOnlyFansなどを使っていても、すべてが風営法上の届出対象になるわけではありません。一般的な創作活動、ファンコミュニティ運営、コスプレ写真、メイキング動画、非性的な作品紹介など、営業の中心が性的映像提供に当たらない場合は、映像送信型性風俗特殊営業に当たらないことがあります。届出の要否はあくまで法の定義に当てはまるかどうかで決まり、プラットフォーム名だけで決まるわけではありません。
          </p>
          <p className="mt-3">
            ただし、ここでも「少しでも一般向け要素があれば必ず対象外」とは言えません。成人向け投稿の割合、販売の中心商品、誘導の仕方によっては、全体として性的映像提供営業と見られることがあります。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">4-2. 静止画中心でも安心とは言い切れない</h3>
          <p>
            動画販売というテーマから入ると、「動画でなければ関係ないのでは」と考える方もいますが、警察庁の解釈運用基準は、「映像」には静止映像も含まれるとしています。つまり、静止画中心であっても、その内容が性的な行為を表す場面や裸体姿態に当たり、営業として提供されていれば、動画でないことだけを理由に外れるとは言えません。
          </p>
        </section>

        <ConsultButtons lead="ご自身の営業が届出の対象になるか、必要書類や手続きの進め方について、行政書士がご相談を承ります。" />

        {/* Section 5 */}
        <section id="sec5">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            5. 届出が必要か迷ったときに確認すべきポイント
          </h2>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">5-1. 何を売っているのか</h3>
          <p>
            最初に確認すべきなのは、販売しているコンテンツの中身です。性的な行為を表す場面に当たるのか、衣服を脱いだ人の姿態に当たるのか、客の性的好奇心をそそるために見せていると評価されるかを考える必要があります。警察庁の基準はここを中心に組み立てられています。タイトルや宣伝文句だけでなく、実際に提供している中身を見る必要があります。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">5-2. 営業の中心がどこにあるのか</h3>
          <p>
            次に見るべきは、営業の中心がどこにあるかです。Fantiaの一部投稿だけなのか、MyFansのメインプランなのか、OnlyFansの会員ページ全体なのか、あるいは外部サイトと連動した導線なのかによって、実務上の見え方が変わります。警察庁が「専ら」を営業意図と実態で判断するとしている以上、全体像の把握が重要です。
          </p>
          <p className="mt-3">
            「一般向け投稿もある」「趣味の話題も混ざっている」といった事情があっても、それだけで安心はできません。収益の中心と、顧客が何を期待して課金しているかを見直す必要があります。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">5-3. 誰の名義で、どこを本拠として運営しているのか</h3>
          <p>
            届出が必要になる場合は、誰が営業主体なのか、どこに事務所を置くのかという論点も出てきます。警視庁は必要書類として、事務所の使用権原を示す書類、住民票、法人の場合は定款・登記事項証明書・役員全員の住民票を挙げています。つまり、届出はネット上のページだけで完結せず、現実の営業主体と事務所の整理が必要です。
          </p>
          <p className="mt-3">
            ここで初めて、「プラットフォームで売っているだけ」という感覚と、実際の法務対応の差が見えてきます。販売ページはオンラインでも、営業主体と事務所はオフラインで整理しなければなりません。
          </p>
        </section>

        {/* Section 6 */}
        <section id="sec6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            6. 届出が必要な場合の基本的な流れ
          </h2>
          <div className="my-10">
            <Image
              src="/images/sample/fantia_2.jpg"
              alt="映像送信型性風俗特殊営業の届出が必要な場合の基本的な流れと必要書類の一覧"
              width={915}
              height={423}
              className="w-[85%] mx-auto h-auto rounded-lg"
            />
          </div>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">6-1. 必要書類</h3>
          <p>
            警視庁の案内では、映像送信型性風俗特殊営業の届出に必要な書類として、営業開始届出書、営業の方法を記載した書類、事務所の使用権原を疎明する書類、住民票、法人の場合は定款・法人登記事項証明書・役員全員の住民票が示されています。
          </p>
          <p className="mt-3">
            この一覧だけを見るとシンプルに見えますが、実務上は「どのページを営業単位として整理するか」「どの名義で届け出るか」「事務所をどう説明するか」といった前提整理が難しいことが多いです。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">6-2. 様式と記載例は公開されている</h3>
          <p>
            警視庁は、映像送信型性風俗特殊営業の営業開始届出書と営業の方法の書類について、PDF、Word、記載例を公開しています。したがって、様式そのものが手に入らないという問題は通常ありません。
          </p>
          <p className="mt-3">
            ただし、様式があることと、自分のケースに当てはめて正確に作れることは別です。特に、FantiaやOnlyFansのような外部プラットフォーム型では、営業ページの考え方や説明の仕方で迷いやすいです。
          </p>
        </section>

        {/* Section 7 */}
        <section id="sec7">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            7. 行政書士に相談した方がよいケース
          </h2>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">7-1. 「必要かどうか」自体で迷っているとき</h3>
          <p>
            一番相談価値が高いのは、そもそも届出が必要かどうかで迷っているときです。法律上の定義はあっても、実際の投稿内容、販売方法、ページ構成に当てはめると判断が難しいことがあります。特に、一般向けコンテンツと成人向けコンテンツが混在しているケース、複数プラットフォームを併用しているケースでは、自己判断が危うくなりやすいです。
          </p>
          <p className="mt-3">
            CandFansも利用する場合の届出の考え方は、
            <Link href="/blog/candfans-fuei-notification" className="text-violet-700 hover:underline">
              CandFansで風営法の届出が必要になるケースと手続き
            </Link>
            で解説しています。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">7-2. 個人と法人のどちらで進めるべきか迷っているとき</h3>
          <p>
            個人で活動してきたが今後は事業化したい、あるいは最初から法人運営を考えている場合は、届出の前提設計が重要になります。法人で進めると必要書類も増えるため、早い段階で整理しておく方が安全です。
          </p>

          <h3 className="text-[16px] md:text-[19px] font-bold text-gray-800 mt-6 mb-2">7-3. 事務所や運営実態の整理が曖昧なとき</h3>
          <p>
            届出が必要だとしても、どこを事務所にするか、どのページを営業単位として整理するかが曖昧だと、書類作成が進みません。このタイプの相談は、書式の問題というより、事業設計そのものの問題です。だからこそ、単なる代書ではなく、前提整理から入れる専門家に相談する価値があります。
          </p>
        </section>

        {/* Section 8 */}
        <section id="sec8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-violet-500 pl-3 mb-4">
            8. まとめ
          </h2>
          <p>
            Fantia・MyFans・OnlyFansで動画販売をする場合、届出が必要かどうかは、プラットフォーム名だけでは決まりません。重要なのは、販売しているコンテンツの内容、営業の中心がどこにあるか、性的映像を営業として継続的に提供しているかどうかです。風営法上、映像送信型性風俗特殊営業は、性的な行為を表す場面又は衣服を脱いだ人の姿態の映像を、専ら性的好奇心をそそるために見せる営業として定義されており、静止画も動画も含まれます。
          </p>
          <p className="mt-3">
            また、警視庁は映像送信型性風俗特殊営業をホームページごとの届出として扱い、営業開始届出書、営業方法の書類、事務所資料、住民票などを必要書類として公表しています。したがって、外部プラットフォーム利用だから当然に対象外と考えるのは危険です。
          </p>
          <p className="mt-3">
            自分のケースで届出が必要かどうか分からない場合は、プラットフォーム名ではなく、投稿内容、課金の仕組み、営業の中心ページ、運営主体を基準に見直すことが大切です。とくに、成人向けコンテンツを継続販売している方、会員制で性的映像を提供している方、個人から事業化へ移行しようとしている方は、早めに行政書士へ相談し、法的整理を済ませてから運営を進める方が安全です。
          </p>
        </section>

      </div>

      <RelatedArticles
        articles={[
          { slug: "fuei-side-business", title: "映像送信型性風俗特殊営業の届出は副業でも必要？個人クリエイター向け解説" },
          { slug: "fuei-multiple-sites", title: "複数サイトを運営する場合の映像送信型性風俗特殊営業の届出ルール" },
          { slug: "video-fuuei-notification", title: "映像送信型性風俗特殊営業の届出手順｜行政書士が完全解説" },
        ]}
      />

      <AuthorBlock />
    </article>
  );
}
