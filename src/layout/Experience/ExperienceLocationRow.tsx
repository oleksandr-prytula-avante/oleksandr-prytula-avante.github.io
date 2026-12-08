import type { ExperienceTimelineItem } from "@root/constants/experience";
import { useI18n } from "@root/hooks/useI18n";
import { PipeSeparatedText } from "@root/components/PipeSeparatedText";
import { TimelineRow } from "@root/components/Timeline/TimelineRow";
import { ExperienceLocationIcon } from "@root/components/icons/ExperienceLocationIcon";

type ExperienceLocationRowProps<TItem extends ExperienceTimelineItem> = {
  item: TItem;
};

export function ExperienceLocationRow<TItem extends ExperienceTimelineItem>(
  props: ExperienceLocationRowProps<TItem>,
) {
  const { item } = props;
  const i18n = useI18n();
  const { textKeys } = item;
  const locationText = i18n.t(textKeys.location);

  return (
    <TimelineRow variant="meta" icon={<ExperienceLocationIcon />}>
      <PipeSeparatedText
        value={locationText}
        hideLastPartOnMobile
        stackOnMobile
        inlineContent
      />
    </TimelineRow>
  );
}
