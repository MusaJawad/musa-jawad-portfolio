export type Link = { label: string; href: string };

export type Project = {
  title: string;
  year: string;
  kind: string;
  text: string;
  stack: string;
  links: Link[];
  image: string;
  alt: string;
  width: number;
  height: number;
  video?: string;
};

export type SmallProject = {
  title: string;
  text: string;
  links: Link[];
};

export type Job = {
  role: string;
  organization: string;
  dates: string;
  points: string[];
};

export type Testimonial = {
  quote: string;
  author: string;
  from: string;
};
