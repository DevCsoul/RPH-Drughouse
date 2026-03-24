export interface Article {
  id: number;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

const BASE: Omit<Article, "id" | "category"> = {
  date: "05 Aug 2025",
  title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  excerpt:
    "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
  image: "/images/sample.png",
};

function makeItems(category: string, count: number): Article[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    category,
    ...BASE,
  }));
}

export const newsItems = makeItems("News Category", 12);
export const healthTips = makeItems("Health Tips Category", 12);
