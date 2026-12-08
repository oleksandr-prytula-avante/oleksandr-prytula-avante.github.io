import type { EducationTimelineItem } from "@root/constants/education";
import { PipeSeparatedText } from "@root/components/PipeSeparatedText";
import { TimelineRow } from "@root/components/Timeline/TimelineRow";
import { useI18n } from "@root/hooks/useI18n";
import { EducationDegreeIcon } from "@root/components/icons/EducationDegreeIcon";

type EducationDegreeRowProps<TItem extends EducationTimelineItem> = {
  item: TItem;
};

export function EducationDegreeRow<TItem extends EducationTimelineItem>(
  props: EducationDegreeRowProps<TItem>,
) {
  const { item } = props;
  const i18n = useI18n();
  const { textKeys } = item;

  return (
    <TimelineRow icon={<EducationDegreeIcon />}>
      <PipeSeparatedText
        value={i18n.t(textKeys.program)}
        stackOnMobile
        inlineContent
      />
    </TimelineRow>
  );
}
