import type { CaseStudy } from "./content";

// The reading order. The homepage lists these six, and "Next" walks through them in the same order:
// Pave first, then the other Quickbase products, then Synapse-Sys.
export const featuredCaseStudyIds = [
  "designing-pave",
  "pave-new-look",
  "pave-loading-animation",
  "pipelines",
  "connection-central",
  "synapse-sys"
] as const;

// Public, but reached from the study it belongs to rather than from the homepage.
export const supportingCaseStudyIds = ["designing-synapse-sys"] as const;

export const publicCaseStudyIds = [...featuredCaseStudyIds, ...supportingCaseStudyIds] as const;

const publicCaseStudyIdSet = new Set<string>(publicCaseStudyIds);

export function isPublicCaseStudy(id: string): boolean {
  return publicCaseStudyIdSet.has(id);
}

function getStudiesById(studies: CaseStudy[], ids: readonly string[]): CaseStudy[] {
  return ids
    .map((id) => studies.find((study) => study.id === id))
    .filter((study): study is CaseStudy => study !== undefined);
}

export function getPublicCaseStudies(studies: CaseStudy[]): CaseStudy[] {
  return getStudiesById(studies, publicCaseStudyIds);
}

export function getFeaturedCaseStudies(studies: CaseStudy[]): CaseStudy[] {
  return getStudiesById(studies, featuredCaseStudyIds);
}

// Previous and next in reading order. The last study leads back to the first, so there is always
// somewhere to go; the first one has no previous.
export function getCaseStudyNeighbours(studies: CaseStudy[], id: string) {
  const order = getPublicCaseStudies(studies);
  const index = order.findIndex((study) => study.id === id);
  if (index < 0) return {};
  return {
    previousStudy: index > 0 ? order[index - 1] : undefined,
    nextStudy: order[(index + 1) % order.length]
  };
}
