import { useEffect, useRef, useState } from "react";
import type { Article } from "../data/articles";
import { ArticleGrid } from "./ArticleComponents";
import Login from "../Pages/Login";

// ── Article List Navbar ──────────────────────────────────────────────────────

function ArticlePageNavbar({ onBack }: { onBack: () => void }) {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <header className="fixed top-0 z-50 w-full">
        <div className="w-full box-border px-3 pt-3 max-w-7xl xl:mx-auto">
          <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 px-3 rounded-full bg-black/50 backdrop-blur-sm gap-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
              className="flex items-center gap-2 shrink-0"
            >
              <img
                src="/images/nav-logo.png"
                alt="RPh Drughouse Logo"
                className="h-6 w-auto"
              />
            </a>
            <div className="flex items-center justify-center">
              <button
                onClick={onBack}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-100 hover:text-blue-400 rounded transition-colors"
              >
                Home
              </button>
            </div>
            <div className="flex items-center justify-end">
              <button
                onClick={() => setShowAuth(true)}
                className="bg-green-500 px-4 py-2 text-sm font-medium text-white rounded-full hover:bg-green-600 cursor-pointer transition-colors shrink-0"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </header>
      {showAuth && <Login errors={{}} onClose={() => setShowAuth(false)} />}
    </>
  );
}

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
      <ArticlePageNavbar onBack={onBack} />

      <div className="bg-linear-to-br from-blue-900 via-blue-800 to-blue-700 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight pt-12">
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