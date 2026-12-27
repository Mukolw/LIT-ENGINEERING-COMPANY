export type Category =
  | "Finishing"
  | "Civil Works"
  | "Construction"
  | "Gold Leaching Plant"
  | "Renovations";

export interface Project {
  id: string;
  title: string;
  category: Category;
  location: string;
  year: string;
  summary: string;
  thumbnail: string;
  gallery: string[];
  scope: string[];
  status: "Completed" | "Ongoing" | "Featured";
}

export interface Service {
  title: string;
  description: string;
  icon: "finish" | "civil" | "build" | "plant" | "renovate";
}