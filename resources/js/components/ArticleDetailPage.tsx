import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import type { Article } from "../data/articles";
import Login from "../Pages/Login";

// ── Article Detail Navbar ────────────────────────────────────────────────────

function ArticleDetailNavbar({ onBack }: { onBack: () => void }) {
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

interface ArticleDetailPageProps {
  article: Article;
  onBack: () => void;
}

export default function ArticleDetailPage({
  article,
  onBack,
}: ArticleDetailPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [article.id]);

  return (
    <div ref={containerRef} className="h-screen overflow-y-auto bg-white">
      <ArticleDetailNavbar onBack={onBack} />

      <div className="w-full h-72 sm:h-96 md:h-120 overflow-hidden bg-gray-200">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
            <Tag className="w-3 h-3" />
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
            <Calendar className="w-3 h-3" />
            {article.date}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-4">
          {article.title}
        </h1>
        <div className="w-14 h-1.5 bg-green-500 rounded-full mb-8" />

        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-5 text-[15px]">
          <p className="text-lg font-medium text-gray-800">{article.excerpt}</p>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum. Sed ut perspiciatis unde omnis iste natus error
            sit voluptatem accusantium doloremque laudantium.
          </p>
          <p>
            Totam rem aperiam eaque ipsa quae ab illo inventore veritatis et
            quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam
            voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
            consequuntur magni dolores eos qui ratione voluptatem sequi
            nesciunt.
          </p>
          <h2 className="text-xl font-bold text-gray-900 pt-4">
            What You Should Know
          </h2>
          <p>
            Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
            consectetur, adipisci velit, sed quia non numquam eius modi tempora
            incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut
            enim ad minima veniam, quis nostrum exercitationem ullam corporis
            suscipit laboriosam.
          </p>
          <p>
            Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse
            quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat
            quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio
            dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.
          </p>
          <h2 className="text-xl font-bold text-gray-900 pt-4">
            Key Takeaways
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Temporibus autem quibusdam et aut officiis debitis rerum
              necessitatibus.
            </li>
            <li>
              Nam libero tempore cum soluta nobis est eligendi optio cumque
              nihil impedit.
            </li>
            <li>
              Itaque earum rerum hic tenetur a sapiente delectus ut aut
              reiciendis voluptatibus.
            </li>
            <li>
              Quas molestias excepturi sint occaecati cupiditate non provident.
            </li>
          </ul>
          <p>
            Similique sunt in culpa qui officia deserunt mollitia animi, id est
            laborum et dolorum fuga. Et harum quidem rerum facilis est et
            expedita distinctio nam libero tempore cum soluta nobis est.
          </p>
        </div>

        <div className="border-t border-gray-100 mt-12 pt-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to articles
          </button>
        </div>
      </div>
    </div>
  );
}