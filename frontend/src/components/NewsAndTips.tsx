import { newsItems, healthTips } from "../data/articles";
import type { Article } from "../data/articles";
import { ArticleGrid, SectionHeader } from "./ArticleComponents";

interface NewsAndTipsProps {
  onSeeAllNews: () => void;
  onSeeAllHealthTips: () => void;
  onArticleSelect: (article: Article) => void;
}

export default function NewsAndTips({
  onSeeAllNews,
  onSeeAllHealthTips,
  onArticleSelect,
}: NewsAndTipsProps) {
  return (
    <section id="news" className="py-16 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* News & Updates */}
        <div>
          <SectionHeader title="News & Updates" onSeeAll={onSeeAllNews} />
          <ArticleGrid
            articles={newsItems.slice(0, 4)}
            onSelect={onArticleSelect}
          />
        </div>

        {/* Health Tips */}
        <div id="health-tips">
          <SectionHeader title="Health Tips" onSeeAll={onSeeAllHealthTips} />
          <ArticleGrid
            articles={healthTips.slice(0, 4)}
            onSelect={onArticleSelect}
          />
        </div>
      </div>
    </section>
  );
}
