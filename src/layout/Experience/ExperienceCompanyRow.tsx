import type { ExperienceTimelineItem } from "@root/constants/experience";
import { useI18n } from "@root/hooks/useI18n";
import { TimelineRow } from "@root/components/Timeline/TimelineRow";
import { ExperienceCompanyIcon } from "@root/components/icons/ExperienceCompanyIcon";
import { splitPipeSeparatedText } from "@root/utils/text";

type ExperienceCompanyRowProps<TItem extends ExperienceTimelineItem> = {
  item: TItem;
};

export function ExperienceCompanyRow<TItem extends ExperienceTimelineItem>({
  item,
}: ExperienceCompanyRowProps<TItem>) {
  const i18n = useI18n();
  const [company, engagement] = splitPipeSeparatedText(
    i18n.t(item.textKeys.name),
  );
  return (
    <TimelineRow variant="heading" icon={<ExperienceCompanyIcon />}>
      <a
        href={item.companyUrl}
        target="_blank"
        rel="noreferrer"
        className="timeline-item__title"
      >
        <span>{company}</span>
        {engagement && (
          <span className="timeline-item__engagement">{engagement}</span>
        )}
      </a>
    </TimelineRow>
  );
}
