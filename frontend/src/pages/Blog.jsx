import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Calendar, User, ArrowRight } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/blog`);
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <>
      <Helmet>
        <title>AI Automation & Local SEO Blog | USA & Canada | GrowVertex</title>
        <meta
          name="description"
          content="Expert insights on AI automation, local SEO, and business growth for USA & Canada. Learn how to automate your local business and dominate local search."
        />
        <meta
          name="keywords"
          content="AI automation blog, local SEO tips, business automation guides, marketing automation, CRM automation"
        />
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 text-white">
              <span className="text-gradient">AI Automation</span> Insights
            </h1>
            <p className="text-xl text-gray-300">
              Expert tips on automating your local business and dominating local search
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          {loading ? (
            <div className="text-center text-white">
              <div className="inline-block w-12 h-12 border-4 border-[#00D9FF] border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4">Loading posts...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center">
              <p className="text-xl text-gray-400">No blog posts available yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} data-testid={`blog-post-${post.slug}`}>
                  <Card className="glass card-hover border-gray-700 h-full flex flex-col overflow-hidden">
                    {post.featured_image && (
                      <div className="w-full h-48 overflow-hidden">
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform hover:scale-110"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{formatDate(post.published_at || post.created_at)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User size={14} />
                          <span>{post.author}</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">{post.title}</h3>
                      <p className="text-gray-400 mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                      <div className="flex items-center text-[#00D9FF] font-semibold hover:text-[#0EA5E9]">
                        Read More <ArrowRight className="ml-2" size={18} />
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
