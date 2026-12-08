import type { EducationTimelineItem } from "@root/constants/education";
import { InlineContent } from "@root/components/InlineContent";
import { TimelineRow } from "@root/components/Timeline/TimelineRow";
import { TimelinePeriod } from "@root/components/Timeline/TimelinePeriod";
import { EducationStatusIcon } from "@root/components/icons/EducationStatusIcon";

type EducationStatusRowProps = {
  item: EducationTimelineItem;
};

export function EducationStatusRow({ item }: EducationStatusRowProps) {
  return (
    <TimelineRow variant="meta" icon={<EducationStatusIcon />}>
      <InlineContent stackOnMobile>
        <TimelinePeriod item={item} />
      </InlineContent>
    </TimelineRow>
  );
}
