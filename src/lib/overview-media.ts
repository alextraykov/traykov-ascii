// A short muted loop with its poster, shown by OverviewVideo.astro.
export type OverviewVideo = {
  kind: "video";
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  description: string;
  label: string;
};
