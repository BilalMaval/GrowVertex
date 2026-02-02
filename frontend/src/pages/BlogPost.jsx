import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/blog/${slug}`);
      setPost(response.data);
    } catch (error) {
      console.error('Error fetching post:', error);
      setError('Post not found');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg pt-32 pb-20">
        <div className="container-custom text-center">
          <div className="inline-block w-12 h-12 border-4 border-[#00D9FF] border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-white">Loading post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen gradient-bg pt-32 pb-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Post Not Found</h1>
          <p className="text-gray-400 mb-8">The blog post you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/blog')} className="bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628]">
            <ArrowLeft className="mr-2" size={18} /> Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.seo_title || post.title} | GrowVertex</title>
        <meta name="description" content={post.seo_description || post.excerpt} />
        {post.keywords && post.keywords.length > 0 && (
          <meta name="keywords" content={post.keywords.join(', ')} />
        )}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            author: {
              '@type': 'Person',
              name: post.author,
            },
            datePublished: post.published_at || post.created_at,
            publisher: {
              '@type': 'Organization',
              name: 'GrowVertex',
            },
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-12">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <Link to="/blog">
              <Button
                variant="ghost"
                className="text-[#00D9FF] hover:text-[#0EA5E9] mb-6 p-0"
                data-testid="back-to-blog-button"
              >
                <ArrowLeft className="mr-2" size={18} /> Back to Blog
              </Button>
            </Link>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6" data-testid="blog-post-title">
              {post.title}
            </h1>
            <div className="flex items-center space-x-6 text-gray-400">
              <div className="flex items-center space-x-2">
                <Calendar size={18} />
                <span>{formatDate(post.published_at || post.created_at)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User size={18} />
                <span>{post.author}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {post.featured_image && (
              <div className="w-full h-96 rounded-2xl overflow-hidden mb-12">
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div
              className="prose prose-invert prose-lg max-w-none"
              data-testid="blog-post-content"
              style={{
                color: '#E5E7EB',
              }}
            >
              <ReactMarkdown
                components={{
                  h1: ({ node, ...props }) => <h1 className="text-white text-4xl font-bold mb-4" {...props} />,
                  h2: ({ node, ...props }) => <h2 className="text-white text-3xl font-bold mt-8 mb-4" {...props} />,
                  h3: ({ node, ...props }) => <h3 className="text-white text-2xl font-bold mt-6 mb-3" {...props} />,
                  p: ({ node, ...props }) => <p className="text-gray-300 mb-4 leading-relaxed" {...props} />,
                  ul: ({ node, ...props }) => <ul className="text-gray-300 mb-4 list-disc pl-6" {...props} />,
                  ol: ({ node, ...props }) => <ol className="text-gray-300 mb-4 list-decimal pl-6" {...props} />,
                  li: ({ node, ...props }) => <li className="mb-2" {...props} />,
                  a: ({ node, ...props }) => (
                    <a className="text-[#00D9FF] hover:text-[#0EA5E9] underline" {...props} />
                  ),
                  blockquote: ({ node, ...props }) => (
                    <blockquote className="border-l-4 border-[#00D9FF] pl-4 italic text-gray-400 my-4" {...props} />
                  ),
                  code: ({ node, inline, ...props }) =>
                    inline ? (
                      <code className="bg-[#1B2B48] px-2 py-1 rounded text-[#00D9FF]" {...props} />
                    ) : (
                      <code className="block bg-[#1B2B48] p-4 rounded-lg overflow-x-auto" {...props} />
                    ),
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-700">
              <Link to="/booking">
                <Button
                  size="lg"
                  className="bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold"
                  data-testid="blog-cta-button"
                >
                  Ready to Automate Your Business? Get Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPost;
