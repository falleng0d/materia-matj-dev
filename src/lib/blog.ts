import { getCollection } from "astro:content";

export const getPosts = async () =>
  (await getCollection("posts")).sort(
    (a, b) => b.data.published.getTime() - a.data.published.getTime(),
  );

export const displayDate = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
