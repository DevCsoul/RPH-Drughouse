import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import type { Article } from "../data/articles";
import { ArticleGrid } from "./ArticleComponents";

// ── Page ─────────────────────────────────────────────────────────────────────

interface ArticleListPageProps {
  title: string;
  articles: Article[];
  onBack: () => void;
  onArticleSelect: (article: Article) => void;
}

export default function ArticleListPage({
  title,
  articles,
  onBack,
  onArticleSelect,
}: ArticleListPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div ref={containerRef} className="h-screen overflow-y-auto bg-white">
      <div className="bg-linear-to-br from-blue-900 via-blue-800 to-blue-700 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-medium text-blue-100 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </button>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mt-7">
            {title}
          </h1>
          <p className="text-blue-200 mt-3 text-sm">
            {articles.length} articles
          </p>
        </div>
      </div>

      <section className="py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <ArticleGrid
            articles={articles}
            cols={4}
            animate={false}
            onSelect={onArticleSelect}
          />
        </div>
      </section>
    </div>
  );
}
