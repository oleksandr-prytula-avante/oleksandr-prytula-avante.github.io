export type SkillInteractionProps = {
  hoveredSkill?: string | null | undefined;
  onSkillEnter: (skill: string) => void;
  onSkillLeave: () => void;
};
