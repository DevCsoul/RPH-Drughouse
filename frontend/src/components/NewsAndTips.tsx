const newsItems = [
  {
    id: 1,
    category: "News Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
  {
    id: 2,
    category: "News Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
  {
    id: 3,
    category: "News Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
  {
    id: 4,
    category: "News Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
];

const healthTips = [
  {
    id: 1,
    category: "Health Tips Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
  {
    id: 2,
    category: "Health Tips Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
  {
    id: 3,
    category: "Health Tips Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
  {
    id: 4,
    category: "Health Tips Category",
    date: "05 Aug 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    excerpt:
      "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
    image: "/images/sample.png",
  },
];

interface Article {
  id: number;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

function ArticleCard({ article, delay }: { article: Article; delay: number }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group cursor-pointer"
    >
      <div className="w-full h-44 rounded-lg overflow-hidden mb-3 bg-gray-200">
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

function SectionHeader({ title }: { title: string }) {
  return (
    <div data-aos="fade-up" className="flex items-center justify-between mb-6">
      <h2 className="text-3xl md:text-4xl font-black text-gray-900">{title}</h2>
      <a
        href="#"
        className="flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium text-sm transition-colors"
      >
        See All
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  );
}

export default function NewsAndTips() {
  return (
    <section id="news" className="py-16 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div>
          <SectionHeader title="News & Updates" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsItems.map((article, i) => (
              <ArticleCard key={article.id} article={article} delay={i * 80} />
            ))}
          </div>
        </div>

        <div id="health-tips">
          <SectionHeader title="Health Tips" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthTips.map((article, i) => (
              <ArticleCard key={article.id} article={article} delay={i * 80} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
