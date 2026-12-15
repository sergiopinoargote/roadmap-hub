export interface MapSection {
  title: string;
  topics: { id: string; title: string }[];
}

export interface MapTopic {
  id: string;
  label: string;
  title: string;
  x: number;
  y: number;
}

export interface MapBranch {
  label: string;
  title: string;
  x: number;
  y: number;
  topics: MapTopic[];
}

export interface RoadmapMap {
  width: number;
  height: number;
  rowHeight: number;
  boxHeight: number;
  root: { label: string; title: string; x: number; y: number; w: number };
  branches: MapBranch[];
  sectionW: number;
  topicW: number;
  links: { d: string }[];
}

/** Cuts long text so it fits a box. The full text stays available as a tooltip. */
export function fit(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

const ROW = 36;
const BOX = 28;
const GAP = 16;
const PAD = 8;
const ROOT_W = 190;
const SECTION_X = 270;
const SECTION_W = 250;
const TOPIC_X = 590;
const TOPIC_W = 330;

const curve = (x1: number, y1: number, x2: number, y2: number): string => {
  const mid = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
};

/** Left-to-right tree: roadmap, then its sections, then their topics. Pure numbers, drawn by ConceptMap.astro. */
export function layoutMap(
  rootTitle: string,
  sections: MapSection[],
): RoadmapMap {
  let row = 0;
  const branches: MapBranch[] = sections.map((section, i) => {
    if (i > 0) row += GAP / ROW;
    const topics = section.topics.map((t) => {
      const y = PAD + BOX / 2 + row * ROW;
      row += 1;
      return {
        id: t.id,
        label: fit(t.title, 44),
        title: t.title,
        x: TOPIC_X,
        y,
      };
    });
    const ys = topics.map((t) => t.y);
    return {
      label: fit(section.title, 32),
      title: section.title,
      x: SECTION_X,
      y: (Math.min(...ys) + Math.max(...ys)) / 2,
      topics,
    };
  });

  const sectionYs = branches.map((b) => b.y);
  const rootY = (Math.min(...sectionYs) + Math.max(...sectionYs)) / 2;
  const lastY = Math.max(...branches.flatMap((b) => b.topics.map((t) => t.y)));

  const links = [
    ...branches.map((b) => ({ d: curve(ROOT_W, rootY, b.x, b.y) })),
    ...branches.flatMap((b) =>
      b.topics.map((t) => ({ d: curve(b.x + SECTION_W, b.y, t.x, t.y) })),
    ),
  ];

  return {
    width: TOPIC_X + TOPIC_W + 2,
    height: lastY + BOX / 2 + PAD,
    rowHeight: ROW,
    boxHeight: BOX,
    root: {
      label: fit(rootTitle, 24),
      title: rootTitle,
      x: 0,
      y: rootY,
      w: ROOT_W,
    },
    branches,
    sectionW: SECTION_W,
    topicW: TOPIC_W,
    links,
  };
}
