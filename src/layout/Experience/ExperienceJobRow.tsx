import type { ExperienceTimelineItem } from "@root/constants/experience";
import { useI18n } from "@root/hooks/useI18n";
import { TimelineRow } from "@root/components/Timeline/TimelineRow";
import { ExperienceJobTitleIcon } from "@root/components/icons/ExperienceJobTitleIcon";
import { TimelinePeriod } from "@root/components/Timeline/TimelinePeriod";

type ExperienceJobRowProps<TItem extends ExperienceTimelineItem> = {
  item: TItem;
};

export function ExperienceJobRow<TItem extends ExperienceTimelineItem>({
  item,
}: ExperienceJobRowProps<TItem>) {
  const i18n = useI18n();

  return (
    <TimelineRow icon={<ExperienceJobTitleIcon />}>
      <div className="timeline-item__role-group">
        <p>{i18n.t(item.textKeys.jobTitle)}</p>
        <div className="timeline-item__period-row">
          <TimelinePeriod item={item} hideDurationOnMobile />
        </div>
      </div>
    </TimelineRow>
  );
}
