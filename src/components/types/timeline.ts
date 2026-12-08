import type { ComponentType } from "react";

import type { SkillTagLabel } from "@root/constants/skillTags";
import type { ETranslationKey } from "@root/i18n/types";
import type { SkillInteractionProps } from "@root/components/types/skills";

export type TimelineTextKeys = {
  name: ETranslationKey;
  highlights: ETranslationKey[];
};

export type TimelineDataItem = {
  id: string;
  companyUrl: string;
  companyLogoSrc: string;
  technologyTags: SkillTagLabel[];
  textKeys: TimelineTextKeys;
};

export type DatedTimelineItem = TimelineDataItem & {
  startDate: string;
  endDate: string | null;
};

export type TimelineContentProps<TItem extends TimelineDataItem> =
  SkillInteractionProps & {
    FirstRowComponent: ComponentType<{ item: TItem }>;
    SecondRowComponent: ComponentType<{ item: TItem }>;
    ThirdRowComponent: ComponentType<{ item: TItem }>;
    DetailsComponent?: ComponentType<{ item: TItem }> | undefined;
  };
