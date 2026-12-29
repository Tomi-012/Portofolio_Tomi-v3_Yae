import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Heart, MessageCircle, Clock, Loader2, RefreshCw, BookOpen, Calendar, ArrowLeft, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router';

interface DevToArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  cover_image: string | null;
  social_image: string;
  published_at: string;
  reading_time_minutes: number;
  positive_reactions_count: number;
  comments_count: number;
  tag_list: string[];
  user: {
    name: string;
    username: string;
    profile_image: string;
  };
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 }
};

const BlogCard: React.FC<{ article: DevToArticle }> = ({ article }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <motion.a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      variants={itemVariants}
      initial="hidden"
      animate="show"
      className="group relative bg-dark-800 rounded-xl overflow-hidden border border-white/10 hover:border-accent-cyan/50 transition-all duration-300 flex flex-col h-full cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]"
    >
      <div className="relative h-36 sm:h-44 md:h-48 overflow-hidden">
        <div className="absolute inset-0 bg-accent-cyan/20 mix-blend-multiply group-hover:bg-transparent transition-all z-10 duration-500" />
        <img
          src={article.cover_image || article.social_image || 'https://dev.to/social_previews/article/placeholder.png'}
          alt={article.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/40 backdrop-blur-[2px]">
          <span className="bg-black/70 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-mono border border-accent-cyan backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2">
            <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5" /> Read on DEV.to
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow relative z-30 bg-dark-800">
        <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-gray-500 mb-2 sm:mb-3 font-mono">
          <span className="flex items-center gap-1">
            <Calendar size={10} className="sm:w-3 sm:h-3" />
            {formatDate(article.published_at)}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={10} className="sm:w-3 sm:h-3" />
            {article.reading_time_minutes} min read
          </span>
        </div>

        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors line-clamp-2">
          {article.title}
        </h3>

        <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 flex-grow">
          {article.description}
        </p>

        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          {article.tag_list.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] sm:text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <img
              src={article.user.profile_image}
              alt={article.user.name}
              className="w-5 h-5 sm:w-6 sm:h-6 rounded-full"
            />
            <span className="text-[10px] sm:text-xs text-gray-400 truncate max-w-[100px] sm:max-w-none">{article.user.name}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Heart size={10} className="text-red-400 sm:w-3 sm:h-3" />
              {article.positive_reactions_count}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={10} className="sm:w-3 sm:h-3" />
              {article.comments_count}
            </span>
          </div>
        </div>
      </div>
    </motion.a>
  );
};

const BlogPage: React.FC = () => {
  const { t } = useLanguage();
  const [articles, setArticles] = useState<DevToArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const fetchArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://dev.to/api/articles?per_page=50&top=30');
      if (!response.ok) throw new Error('Failed to fetch articles');
      const data = await response.json();
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const filteredArticles = useMemo(() => {
    let result = articles;

    if (searchQuery) {
      result = result.filter(
        (article) =>
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedTag) {
      result = result.filter((article) => article.tag_list.includes(selectedTag));
    }

    return result;
  }, [searchQuery, selectedTag, articles]);

  const allTags = [...new Set(articles.flatMap((article) => article.tag_list))].slice(0, 15);
  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-accent-cyan transition-colors mb-4 sm:mb-6 font-mono text-xs sm:text-sm"
          >
            <ArrowLeft size={14} className="sm:w-4 sm:h-4" />
            {t('blog.backHome')}
          </Link>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 flex items-center">
            <BookOpen className="text-accent-cyan mr-3 sm:mr-4" size={28} />
            {t('blog.pageTitle')}
          </h1>
          <div className="h-1 w-16 sm:w-20 bg-accent-purple mb-3 sm:mb-4"></div>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg">
            {t('blog.pageSubtitle')}
          </p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 sm:mb-8 space-y-3 sm:space-y-4"
        >
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              placeholder={t('blog.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(12);
              }}
              className="w-full bg-dark-800 border border-white/10 rounded-lg pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-white text-sm sm:text-base placeholder-gray-500 focus:border-accent-cyan outline-none transition-colors"
            />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            <button
              onClick={() => {
                setSelectedTag(null);
                setVisibleCount(12);
              }}
              className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono transition-all ${
                selectedTag === null
                  ? 'bg-accent-cyan text-black'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSelectedTag(tag === selectedTag ? null : tag);
                  setVisibleCount(12);
                }}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono transition-all ${
                  selectedTag === tag
                    ? 'bg-accent-cyan text-black'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 sm:py-20">
            <Loader2 size={32} className="text-accent-cyan animate-spin mb-3 sm:mb-4 sm:w-10 sm:h-10" />
            <p className="text-gray-400 font-mono text-sm sm:text-base">{t('blog.loading')}</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex flex-col items-center justify-center py-16 sm:py-20">
            <p className="text-red-400 mb-3 sm:mb-4 text-sm sm:text-base">{error}</p>
            <button
              onClick={fetchArticles}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-accent-cyan/10 text-accent-cyan rounded hover:bg-accent-cyan/20 transition-colors font-mono text-sm"
            >
              <RefreshCw size={14} className="sm:w-4 sm:h-4" />
              {t('blog.retry')}
            </button>
          </div>
        )}

        {/* Articles Grid */}
        {!loading && !error && (
          <>
            {filteredArticles.length === 0 ? (
              <div className="text-center py-16 sm:py-20">
                <p className="text-gray-400 text-sm sm:text-base">{t('blog.noResults')}</p>
              </div>
            ) : (
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <AnimatePresence>
                  {displayedArticles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <BlogCard article={article} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Load More */}
            {hasMore && (
              <div className="mt-8 sm:mt-12 text-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="px-6 sm:px-8 py-2.5 sm:py-3 bg-transparent border border-accent-cyan/50 text-accent-cyan rounded hover:bg-accent-cyan/10 hover:border-accent-cyan transition-all font-mono uppercase tracking-wider text-xs sm:text-sm"
                >
                  {t('blog.loadMore')} ({filteredArticles.length - visibleCount} more)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
