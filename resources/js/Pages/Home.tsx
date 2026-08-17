import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Branches from "../components/Branches";
import Services from "../components/Services";
import NewsAndTips from "../components/NewsAndTips";
import Franchise from "../components/Franchise";
import FAQs from "../components/FAQs";
import Testimonials from "../components/Testimonials";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";
import ArticleListPage from "../components/ArticleListPage";
import ArticleDetailPage from "../components/ArticleDetailPage";
import { newsItems, healthTips, type Article } from "../data/articles";

type Page = "home" | "news" | "health-tips" | "article";

export default function Home() {
  const [page, setPage] = useState<Page>("home");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  // Track which list page to return to after viewing an article
  const [previousListPage, setPreviousListPage] = useState<
    "news" | "health-tips" | null
  >(null);

  // When on any non-home page, lock window scroll so only the inner container scrolls
  useEffect(() => {
    const isSubPage = page !== "home";
    document.documentElement.style.overflow = isSubPage ? "hidden" : "";
    document.body.style.overflow = isSubPage ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [page]);

  const handleArticleSelect = (
    article: Article,
    fromPage: "news" | "health-tips" | null = null,
  ) => {
    setSelectedArticle(article);
    setPreviousListPage(fromPage);
    setPage("article");
  };

  // Back from article: return to the list page the user came from, or home
  const handleArticleBack = () => {
    if (previousListPage) {
      setPage(previousListPage);
    } else {
      setPage("home");
    }
  };

  if (page === "article" && selectedArticle) {
    return (
      <ArticleDetailPage article={selectedArticle} onBack={handleArticleBack} />
    );
  }

  if (page === "news") {
    return (
      <ArticleListPage
        title="News & Updates"
        articles={newsItems}
        onBack={() => setPage("home")}
        onArticleSelect={(article) => handleArticleSelect(article, "news")}
      />
    );
  }

  if (page === "health-tips") {
    return (
      <ArticleListPage
        title="Health Tips"
        articles={healthTips}
        onBack={() => setPage("home")}
        onArticleSelect={(article) =>
          handleArticleSelect(article, "health-tips")
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Branches />
        <Services />
        <NewsAndTips
          onSeeAllNews={() => setPage("news")}
          onSeeAllHealthTips={() => setPage("health-tips")}
          onArticleSelect={(article) => handleArticleSelect(article, null)}
        />
        <Franchise />
        <FAQs />
        <Testimonials />
        <ContactUs />
        <Footer />
      </main>
    </div>
  )
}
