/** One blog article, as shown in the Featured card and in every BlogCard. */
export interface BlogPost {
  /** Link to the article page */
  href: string;
  title: string;
  description: string;
  category: string;
  /** e.g. "Jun 11, 2026" */
  date: string;
  /** ISO date for <time dateTime>, e.g. "2026-06-11" */
  dateTime: string;
  /** e.g. "7 min read" */
  readTime: string;
}
