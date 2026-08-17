import { ArrowIcon } from "./Ui";
import type { Article } from "../data/articles";

// ── Article Card ─────────────────────────────────────────────────────────────

interface ArticleCardProps {
  article: Article;
  delay?: number;
  /** Set to false on full listing pages so AOS doesn't hide off-screen cards */
  animate?: boolean;
  /** Called when the card is clicked to navigate to the article detail page */
  onSelect?: (article: Article) => void;
}

export function ArticleCard({
  article,
  delay = 0,
  animate = true,
  onSelect,
}: ArticleCardProps) {
  const aosProps = animate
    ? { "data-aos": "fade-up", "data-aos-delay": delay }
    : {};

  return (
    <div
      {...aosProps}
      className="group cursor-pointer"
      onClick={() => onSelect?.(article)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect?.(article)}
      aria-label={`Read: ${article.title}`}
    >
      {/* Thumbnail */}
      <div className="w-full h-44 rounded-xl overflow-hidden mb-3 bg-gray-200">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-xs">{article.category}</span>
        <span className="text-gray-400 text-xs">{article.date}</span>
      </div>
      <h4 className="font-bold text-gray-900 text-sm leading-snug mb-2 group-hover:text-blue-600 transition-colors">
        {article.title}
      </h4>
      <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
        {article.excerpt}
      </p>
    </div>
  );
}

// ── Section Header with "See All" ─────────────────────────────────────────────

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
}

export function SectionHeader({ title, onSeeAll }: SectionHeaderProps) {
  return (
    <div data-aos="fade-up" className="flex items-center justify-between mb-6">
      <h2 className="text-3xl md:text-4xl font-black text-gray-900">{title}</h2>
      {onSeeAll && (
        <button
          onClick={onSeeAll}
          className="flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium text-sm transition-colors"
        >
          See All <ArrowIcon />
        </button>
      )}
    </div>
  );
}

// ── Article Grid ──────────────────────────────────────────────────────────────

interface ArticleGridProps {
  articles: Article[];
  cols?: 3 | 4;
  animate?: boolean;
  onSelect?: (article: Article) => void;
}

export function ArticleGrid({
  articles,
  cols = 4,
  animate = true,
  onSelect,
}: ArticleGridProps) {
  const colClass = cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${colClass} gap-6`}>
      {articles.map((article, i) => (
        <ArticleCard
          key={article.id}
          article={article}
          delay={i * 80}
          animate={animate}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
