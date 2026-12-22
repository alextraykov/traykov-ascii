import type { CaseStudy } from "./content";
import type { OverviewVideo } from "./overview-media";
import { featuredCaseStudyIds } from "./public-case-studies";

// The homepage is a list of case studies: one picture, the title and one sentence each.
// Everything else about the work lives inside the study.
type HomeImage = {
  kind: "image";
  src: string;
  width: number;
  height: number;
  alt: string;
};

type HomeWorkDefinition = {
  id: (typeof featuredCaseStudyIds)[number];
  title: string;
  sentence: string;
  media: HomeImage | OverviewVideo;
};

export type HomeWorkItem = HomeWorkDefinition & { study: CaseStudy };

const paveWork: readonly HomeWorkDefinition[] = [
  {
    id: "designing-pave",
    title: "Designing Pave",
    sentence:
      "Planning, direct editing and navigation for an AI app builder, from an early alpha to a public launch in seven months.",
    media: {
      kind: "video",
      src: "/case-studies/media/pave-portfolio-loop.mp4",
      poster: "/case-studies/media/homepage-posters/pave-overview.jpg",
      width: 960,
      height: 540,
      title: "the Pave overview",
      description: "Pave’s builder, Plan Mode, versions and Direct Edit in 26 seconds.",
      label: "Product overview"
    }
  },
  {
    id: "pave-new-look",
    title: "Pave’s new look",
    sentence:
      "A blueprint home and a light mode with depth, designed in code and shipped to every Pave user in one release.",
    media: {
      kind: "image",
      src: "/case-studies/pave-light-mode/live/home-light.webp",
      width: 1600,
      height: 1000,
      alt: "Pave’s home page in light mode, with a prompt field on a drafting-sheet background."
    }
  },
  {
    id: "pave-loading-animation",
    title: "Pave loading system",
    sentence:
      "A build-wait loop and an agent-status chip that show what Pave is doing while you wait.",
    media: {
      kind: "image",
      src: "/case-studies/media/pave-loading-system-poster.jpg",
      width: 1280,
      height: 720,
      alt: "Pave’s builder during a build: the plan on the left, the Pave mark on the empty canvas."
    }
  }
];

const otherWork: readonly HomeWorkDefinition[] = [
  {
    id: "pipelines",
    title: "Quickbase Pipelines",
    sentence:
      "Three years of automation design: account connections, AI-drafted steps you can edit, and a code mode for experts.",
    media: {
      kind: "image",
      src: "/case-studies/quickbase/pipelines-ai-step-creation-flow.webp",
      width: 1440,
      height: 1083,
      alt: "Pipelines design showing an AI-drafted automation step open for editing."
    }
  },
  {
    id: "connection-central",
    title: "Connection Central",
    sentence:
      "One place to see what an integration touches, reorganised around resources after a study with 13 Solution Architects.",
    media: {
      kind: "image",
      src: "/case-studies/quickbase/cc-pipelines-list.webp",
      width: 1600,
      height: 1137,
      alt: "Connection Central’s pipelines list, with status, activity and connected resources per row."
    }
  },
  {
    id: "synapse-sys",
    title: "Synapse-Sys",
    sentence:
      "An infinite canvas for research and synthesis, designed and built solo, now in closed beta.",
    media: {
      kind: "image",
      src: "/case-studies/media/synapse-sys-design-midnight.png",
      width: 1920,
      height: 1080,
      alt: "The Synapse-Sys canvas in its dark theme, with connected research nodes."
    }
  }
];

function withStudies(definitions: readonly HomeWorkDefinition[], studies: readonly CaseStudy[]): HomeWorkItem[] {
  return definitions.map((definition) => {
    const study = studies.find((candidate) => candidate.id === definition.id);
    if (!study) throw new Error(`The homepage lists a case study that does not exist: ${definition.id}`);
    return { ...definition, study };
  });
}

export function getHomeWork(studies: readonly CaseStudy[]): { pave: HomeWorkItem[]; other: HomeWorkItem[] } {
  return { pave: withStudies(paveWork, studies), other: withStudies(otherWork, studies) };
}
