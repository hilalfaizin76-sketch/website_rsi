import { X, Calendar, User, BookOpen } from 'lucide-react';
import { Article } from '../types';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export default function ArticleModal({ article, onClose }: ArticleModalProps) {
  if (!article) return null;

  // Simple parser to render headers and bullets from markdown-like text
  const renderContentHTML = (text: string) => {
    return text.split('\n').map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('###')) {
        return <h4 key={idx} className="font-sans text-base font-bold text-[#007D88] mt-5 mb-2">{trimmed.replace('###', '')}</h4>;
      }
      if (trimmed.startsWith('*')) {
        return (
          <li key={idx} className="ml-5 list-disc text-sm text-gray-700 leading-relaxed mb-1">
            {trimmed.replace('*', '').trim()}
          </li>
        );
      }
      if (trimmed === '') {
        return <div key={idx} className="h-2" />;
      }
      return <p key={idx} className="text-sm text-gray-700 leading-relaxed text-justify mb-3">{trimmed}</p>;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div 
        id="article-details-modal" 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150 flex flex-col max-h-[90vh]"
      >
        {/* Header Cover Image */}
        <div className="relative h-48 sm:h-64 overflow-hidden bg-gray-100 shrink-0">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Close button inside cover */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/60 text-white rounded-full hover:bg-black/80 transition-all cursor-pointer"
            id="close-article-top"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title on cover */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="px-2 py-0.5 text-[10px] font-bold bg-[#79D227] rounded text-white tracking-wider uppercase">
              {article.tag}
            </span>
            <h3 className="font-sans text-lg sm:text-xl font-bold tracking-tight mt-1.5 leading-tight text-white drop-shadow-sm">
              {article.title}
            </h3>
          </div>
        </div>

        {/* Article Metadata Bar */}
        <div className="bg-gray-50 border-b border-gray-100 px-6 py-3 shrink-0 flex flex-wrap gap-4 text-xs text-gray-500 font-semibold">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#007D88]" />
            <span>{article.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#007D88]" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <BookOpen className="w-3.5 h-3.5 text-[#79D227]" />
            <span>Artikel Kesehatan Resmi</span>
          </div>
        </div>

        {/* Content Section (Scrollable) */}
        <div className="p-6 overflow-y-auto space-y-1" id="article-scroll-body">
          {renderContentHTML(article.content)}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 shrink-0 flex justify-end">
          <button
            onClick={onClose}
            id="close-article-bottom"
            className="px-5 py-2 rounded-xl bg-[#007D88] hover:bg-[#0E6C75] text-xs font-bold text-white shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            Tutup Artikel
          </button>
        </div>
      </div>
    </div>
  );
}
