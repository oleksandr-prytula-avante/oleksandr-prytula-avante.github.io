import assert from "node:assert/strict";
import { after, before, test } from "node:test";

import { createServer, type ViteDevServer } from "vite";

type TimelineItem = {
  id: string;
  startDate: string;
  technologyTags: string[];
};

type ProjectItem = Omit<TimelineItem, "startDate"> & {
  screenshots: Array<{ src: string; width: number; height: number }>;
};

let server: ViteDevServer;
let experienceItems: TimelineItem[];
let educationItems: TimelineItem[];
let projectItems: ProjectItem[];
let skillLabels: string[];
let commonSkillTags: string[];
let commonSkillTagSet: Set<string>;

before(async () => {
  server = await createServer({
    appType: "custom",
    server: { hmr: false, middlewareMode: true, ws: false },
  });
  const [experience, education, projects, skills] = await Promise.all([
    server.ssrLoadModule("/src/constants/experience.ts"),
    server.ssrLoadModule("/src/constants/education.ts"),
    server.ssrLoadModule("/src/constants/projects.ts"),
    server.ssrLoadModule("/src/constants/skillTags.ts"),
  ]);
  experienceItems = experience.EXPERIENCE_TIMELINE_ITEMS;
  educationItems = education.EDUCATION_TIMELINE_ITEMS;
  projectItems = projects.PROJECT_TIMELINE_ITEMS;
  skillLabels = skills.ALL_SKILL_TAGS.map(
    ({ label }: { label: string }) => label,
  );
  commonSkillTags = skills.COMMON_SKILL_TAGS;
  commonSkillTagSet = skills.COMMON_SKILL_TAG_SET;
});

after(async () => {
  await server.close();
});

test("resume timelines preserve their canonical newest-first order", () => {
  assert.deepEqual(
    experienceItems.map(({ id }) => id),
    ["omnora", "digitalsuits", "code-and-care", "lanars"],
  );
  assert.deepEqual(
    educationItems.map(({ id }) => id),
    ["education-duet", "education-binary-studio", "education-knu"],
  );

  for (const items of [experienceItems, educationItems]) {
    for (let index = 1; index < items.length; index += 1) {
      assert.ok(items[index - 1].startDate > items[index].startDate);
    }
  }
});

test("every timeline technology resolves to the canonical skill catalog", () => {
  const catalogLabels = new Set(skillLabels);
  const timelineItems = [
    ...experienceItems,
    ...educationItems,
    ...projectItems,
  ];

  for (const item of timelineItems) {
    for (const technology of item.technologyTags) {
      assert.ok(
        catalogLabels.has(technology),
        `${item.id} references unknown technology: ${technology}`,
      );
    }
  }
});

test("AC-007 common hero tags are derived from the canonical catalog in order", () => {
  const catalogLabels = new Set(skillLabels);

  for (const label of commonSkillTags) {
    assert.ok(
      catalogLabels.has(label),
      `common tag ${label} is missing from the catalog`,
    );
  }

  assert.equal(commonSkillTagSet.size, commonSkillTags.length);
  assert.deepEqual(
    commonSkillTags,
    skillLabels.filter((label) => commonSkillTagSet.has(label)),
  );
});

test("project screenshot metadata is unique and complete", () => {
  assert.deepEqual(
    projectItems.map(({ id }) => id),
    ["project-omnora-authoring"],
  );

  for (const project of projectItems) {
    assert.ok(project.screenshots.length > 0);
    const sources = new Set<string>();

    for (const screenshot of project.screenshots) {
      assert.ok(!sources.has(screenshot.src), `Duplicate: ${screenshot.src}`);
      assert.ok(screenshot.src.startsWith("/assets/images/projects/"));
      assert.ok(screenshot.width > 0);
      assert.ok(screenshot.height > 0);
      sources.add(screenshot.src);
    }
  }
});
