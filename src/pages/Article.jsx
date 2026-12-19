import { Link, useParams } from 'react-router-dom';
import { Linkedin, Twitter } from 'lucide-react';
import Seo from '../components/Seo';
import NotFound from './NotFound';
import { blogPosts, isPublished, readingTime, smartQuotes } from '../data/posts';

export default function Article() {
  const { id } = useParams();
  const article = blogPosts.find((post) => post.id === id && isPublished(post));
  if (!article) return <NotFound />;

  return (
    <>
      <Seo
        title={article.title}
        description={article.summary}
        path={`/writings/${article.id}`}
        type="article"
      />
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link to="/writings"
            className="inline-flex items-center text-neutral-500 hover:text-neutral-900 mb-8 transition-colors duration-200 group"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Writings
          </Link>

          <h1 className="text-3xl md:text-4xl font-heading font-medium text-neutral-900 mb-4 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center space-x-4 text-neutral-500 text-sm mb-12">
            <span>{article.date}</span>
            <span>·</span>
            <span>{Math.ceil(article.content.split(' ').length / 200)} min read</span>
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          {article.content.split('\n\n').map((paragraph, index) => {
            // Check if the paragraph starts with a quote
            if (paragraph.startsWith('"') && paragraph.includes('" - ')) {
              const [quote, author] = paragraph.split('" - ');
              const quoteText = quote.replace(/^"+/, '').trim();
              return (
                <blockquote key={index} className="not-prose border-l-2 border-neutral-300 pl-6 my-10">
                  <p className="text-xl italic text-neutral-800 mb-3 leading-relaxed">“{quoteText}”</p>
                  <footer className="text-sm text-neutral-500">— {author.trim()}</footer>
                </blockquote>
              );
            }

            // Regular paragraph rendering
            return (
              <p key={index} className="mb-6 text-neutral-800 text-lg leading-relaxed">
                {paragraph.split(/(\*\*.*?\*\*)/).map((part, partIndex) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={partIndex} className="font-medium text-neutral-900">{part.slice(2, -2)}</strong>;
                  }
                  return smartQuotes(part);
                })}
              </p>
            );
          })}
        </div>

        {/* Article Footer */}
        <div className="mt-16 pt-8 border-t border-neutral-200">
          <div className="flex items-center justify-between">
            <Link to="/writings"
              className="text-neutral-500 hover:text-neutral-900 font-medium transition-colors duration-200"
            >
              ← More Writings
            </Link>

            <div className="flex items-center space-x-4">
              <a 
                href="https://www.linkedin.com/in/siddhantekale/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-neutral-500 hover:text-neutral-900 transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://x.com/sidekale" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-neutral-500 hover:text-neutral-900 transition-colors duration-200"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
