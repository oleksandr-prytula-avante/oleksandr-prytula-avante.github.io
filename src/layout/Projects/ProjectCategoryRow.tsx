import type { ProjectTimelineItem } from "@root/constants/projects";
import { useI18n } from "@root/hooks/useI18n";
import { TimelineRow } from "@root/components/Timeline/TimelineRow";
import { ProjectCodeIcon } from "@root/components/icons/ProjectCodeIcon";

type ProjectCategoryRowProps = {
  item: ProjectTimelineItem;
};

export function ProjectCategoryRow({ item }: ProjectCategoryRowProps) {
  const i18n = useI18n();

  return (
    <TimelineRow
      className="timeline-item__project-description"
      icon={<ProjectCodeIcon />}
    >
      <span className="min-w-0 min-[1025px]:max-h-[min(30vh,240px)] min-[1025px]:overflow-y-auto">
        {i18n.t(item.categoryKey)}
      </span>
    </TimelineRow>
  );
}
