import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { publishedPosts, readingTime } from '../data/posts';

export default function Writings() {
  return (
    <>
      <Seo
        title="Writings"
        description="Notes on leadership, building products and working with people."
        path="/writings"
      />
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-heading font-medium text-neutral-900 mb-4">Writings</h2>
          <p className="text-lg text-neutral-700">
            Notes on leadership, building products and working with people.
          </p>
        </div>

        <div className="space-y-8">
          {publishedPosts.map((post) => (
            <Link
              key={post.id}
              to={`/writings/${post.id}`}
              className="block border-b border-neutral-100 pb-8 group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
                  {post.title}
                </h3>
                <div className="flex items-center space-x-3 text-sm text-neutral-500">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{readingTime(post)} min read</span>
                </div>
              </div>
              <p className="text-neutral-700 leading-relaxed mb-4">{post.summary}</p>
              <span className="text-neutral-500 text-sm font-medium group-hover:text-neutral-900 transition-colors">
                Read More →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
