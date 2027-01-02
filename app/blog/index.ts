// app/blog/index.ts
import type { ComponentType } from "react";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  keywords?: readonly string[];
  robots?: string;
  publishedTime?: string;
  modifiedTime?: string;
  ogImage?: string;
  isPublished: boolean;
  cat: string;
  img?: string;
  date?: string;
  faqs?: readonly { question: string; answer: string }[];
  /** true の場合、記事下部の共通ブロック「参考法令・資料」を表示しない（記事内に出典一覧がある場合） */
  hideLegalReferences?: boolean;
};

export type PostModule = {
  meta: PostMeta;
  Content: ComponentType;
};

// ─── 記事インポート ───────────────────────────────────────────────────────────
import VideoSexBusinessContent, {
  meta as videoSexBusiness,
} from "./video-fuuei-business";

import NonstoreSexBusinessContent, {
  meta as nonstoreSexBusiness,
} from "./nonstore-fuuei-business";

import VideoFuueiNotificationContent, {
  meta as videoFuueiNotification,
} from "./video-fuuei-notification";

import NonstoreFuueiNotificationContent, {
  meta as nonstoreFuueiNotification,
} from "./nonstore-fuuei-notification";

import OfficeRequirementContent, {
  meta as officeRequirement,
} from "./office-requirement";

import VideoFuueiDocumentsContent, {
  meta as videoFuueiDocuments,
} from "./video-fuuei-documents";

import AdultStreamingLawContent, {
  meta as adultStreamingLaw,
} from "./adult-streaming-law";

import AdultBusinessStartContent, {
  meta as adultBusinessStart,
} from "./adult-business-start";

import FantiaFueiContent, {
  meta as fantiaFuei,
} from "./fantia-fuei";

import AdultStreamingCrimeContent, {
  meta as adultStreamingCrime,
} from "./adult-streaming-crime";

import LiveAgencyStartContent, {
  meta as liveAgencyStart,
} from "./live-agency-start";

import DeliveryTenpoBusinessExamplesContent, {
  meta as deliveryTenpoBusinessExamples,
} from "./delivery-tenpo-business-examples";

import AdultSiteLawContent, {
  meta as adultSiteLaw,
} from "./adult-site-law";

import FueiServiceContent, {
  meta as fueiService,
} from "./fuei-service";

import FueiProcessingTimeContent, {
  meta as fueiProcessingTime,
} from "./fuei-processing-time";

import FueiOverseasServerContent, {
  meta as fueiOverseasServer,
} from "./fuei-overseas-server";

import FueiNotRequiredContent, {
  meta as fueiNotRequired,
} from "./fuei-not-required";

import VideoFuueiPenaltyContent, {
  meta as videoFuueiPenalty,
} from "./video-fuuei-penalty";

import AfterFueiNotificationContent, {
  meta as afterFueiNotification,
} from "./after-fuei-notification";

import FueiSideBusinessContent, {
  meta as fueiSideBusiness,
} from "./fuei-side-business";

import FueiPoliceConsultationContent, {
  meta as fueiPoliceConsultation,
} from "./fuei-police-consultation";

import FueiMultipleSitesContent, {
  meta as fueiMultipleSites,
} from "./fuei-multiple-sites";

import FueiHomeOfficeContent, {
  meta as fueiHomeOffice,
} from "./fuei-home-office";

import FueiPoliceJurisdictionContent, {
  meta as fueiPoliceJurisdiction,
} from "./fuei-police-jurisdiction";

import KosaiClubTodokedeContent, {
  meta as kosaiClubTodokede,
} from "./kosai-club-todokede";

import AiGeneratedContentFueiContent, {
  meta as aiGeneratedContentFuei,
} from "./ai-generated-content-fuei";

import FanvueAiModelFueiContent, {
  meta as fanvueAiModelFuei,
} from "./fanvue-ai-model-fuei";

import MyfansAiContentFueiContent, {
  meta as myfansAiContentFuei,
} from "./myfans-ai-content-fuei";

import AiFaceSwapAvatarLiveStreamingFueiContent, {
  meta as aiFaceSwapAvatarLiveStreamingFuei,
} from "./ai-face-swap-avatar-live-streaming-fuei";

import MyfansFueiNotificationNumberContent, {
  meta as myfansFueiNotificationNumber,
} from "./myfans-fuei-notification-number";

import StripchatFueiNotificationIndividualStudioContent, {
  meta as stripchatFueiNotificationIndividualStudio,
} from "./stripchat-fuei-notification-individual-studio";

import CandfansFueiNotificationContent, {
  meta as candfansFueiNotification,
} from "./candfans-fuei-notification";

import FueiNotificationAfterStartContent, {
  meta as fueiNotificationAfterStart,
} from "./fuei-notification-after-start";

// ─── posts レコード（slug → PostModule） ─────────────────────────────────────
export const posts: Record<string, PostModule> = {
  "video-fuuei-business": {
    meta: videoSexBusiness,
    Content: VideoSexBusinessContent,
  },
  "nonstore-fuuei-business": {
    meta: nonstoreSexBusiness,
    Content: NonstoreSexBusinessContent,
  },
  "video-fuuei-notification": {
    meta: videoFuueiNotification,
    Content: VideoFuueiNotificationContent,
  },
  "nonstore-fuuei-notification": {
    meta: nonstoreFuueiNotification,
    Content: NonstoreFuueiNotificationContent,
  },
  "office-requirement": {
    meta: officeRequirement,
    Content: OfficeRequirementContent,
  },
  "video-fuuei-documents": {
    meta: videoFuueiDocuments,
    Content: VideoFuueiDocumentsContent,
  },
  "adult-streaming-law": {
    meta: adultStreamingLaw,
    Content: AdultStreamingLawContent,
  },
  "adult-business-start": {
    meta: adultBusinessStart,
    Content: AdultBusinessStartContent,
  },
  "fantia-fuei": {
    meta: fantiaFuei,
    Content: FantiaFueiContent,
  },
  "live-agency-start": {
    meta: liveAgencyStart,
    Content: LiveAgencyStartContent,
  },
  "delivery-tenpo-business-examples": {
    meta: deliveryTenpoBusinessExamples,
    Content: DeliveryTenpoBusinessExamplesContent,
  },
  "adult-site-law": {
    meta: adultSiteLaw,
    Content: AdultSiteLawContent,
  },
  "adult-streaming-crime": {
    meta: adultStreamingCrime,
    Content: AdultStreamingCrimeContent,
  },
  "fuei-service": {
    meta: fueiService,
    Content: FueiServiceContent,
  },
  "fuei-processing-time": {
    meta: fueiProcessingTime,
    Content: FueiProcessingTimeContent,
  },
  "fuei-overseas-server": {
    meta: fueiOverseasServer,
    Content: FueiOverseasServerContent,
  },
  "fuei-not-required": {
    meta: fueiNotRequired,
    Content: FueiNotRequiredContent,
  },
  "video-fuuei-penalty": {
    meta: videoFuueiPenalty,
    Content: VideoFuueiPenaltyContent,
  },
  "after-fuei-notification": {
    meta: afterFueiNotification,
    Content: AfterFueiNotificationContent,
  },
  "fuei-side-business": {
    meta: fueiSideBusiness,
    Content: FueiSideBusinessContent,
  },
  "fuei-police-consultation": {
    meta: fueiPoliceConsultation,
    Content: FueiPoliceConsultationContent,
  },
  "fuei-multiple-sites": {
    meta: fueiMultipleSites,
    Content: FueiMultipleSitesContent,
  },
  "fuei-home-office": {
    meta: fueiHomeOffice,
    Content: FueiHomeOfficeContent,
  },
  "fuei-police-jurisdiction": {
    meta: fueiPoliceJurisdiction,
    Content: FueiPoliceJurisdictionContent,
  },
  "kosai-club-todokede": {
    meta: kosaiClubTodokede,
    Content: KosaiClubTodokedeContent,
  },
  "ai-generated-content-fuei": {
    meta: aiGeneratedContentFuei,
    Content: AiGeneratedContentFueiContent,
  },
  "fanvue-ai-model-fuei": {
    meta: fanvueAiModelFuei,
    Content: FanvueAiModelFueiContent,
  },
  "myfans-ai-content-fuei": {
    meta: myfansAiContentFuei,
    Content: MyfansAiContentFueiContent,
  },
  "ai-face-swap-avatar-live-streaming-fuei": {
    meta: aiFaceSwapAvatarLiveStreamingFuei,
    Content: AiFaceSwapAvatarLiveStreamingFueiContent,
  },
  "myfans-fuei-notification-number": {
    meta: myfansFueiNotificationNumber,
    Content: MyfansFueiNotificationNumberContent,
  },
  "stripchat-fuei-notification-individual-studio": {
    meta: stripchatFueiNotificationIndividualStudio,
    Content: StripchatFueiNotificationIndividualStudioContent,
  },
  "candfans-fuei-notification": {
    meta: candfansFueiNotification,
    Content: CandfansFueiNotificationContent,
  },
  "fuei-notification-after-start": {
    meta: fueiNotificationAfterStart,
    Content: FueiNotificationAfterStartContent,
  },
};

// ─── postList（ブログ一覧・サイトマップ用） ───────────────────────────────────
export const postList: PostMeta[] = Object.values(posts).map((p) => p.meta);
