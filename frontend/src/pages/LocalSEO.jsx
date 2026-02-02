import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { MapPin, Search, Star, BarChart, Target, Users, ArrowRight, Check } from 'lucide-react';

const LocalSEO = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Google Business Profile Optimization',
      description: 'Automated optimization of your Google Business Profile including posts, photos, Q&A, and real-time updates.',
    },
    {
      icon: Search,
      title: 'Local Keyword Tracking',
      description: 'Monitor your rankings for location-based keywords. Track competitors and identify ranking opportunities.',
    },
    {
      icon: Star,
      title: 'Review Management Automation',
      description: 'Automated review requests, monitoring, and response systems. Build trust and improve local rankings.',
    },
    {
      icon: BarChart,
      title: 'Citation Building & NAP Consistency',
      description: 'Ensure consistent business information across all directories. Automated citation management and monitoring.',
    },
    {
      icon: Target,
      title: 'Local Content Optimization',
      description: 'SEO-optimized content targeting local search queries. Location pages, service area content, and blog posts.',
    },
    {
      icon: Users,
      title: 'Competitor Analysis',
      description: 'Track competitor local rankings, reviews, and strategies. Stay ahead of the competition in your area.',
    },
  ];

  const benefits = [
    'Rank higher in Google Maps & local search',
    'Get more phone calls and website visits',
    'Automated review generation system',
    'Consistent NAP across all directories',
    'Track ROI with detailed local analytics',
    'Dominate your local market',
  ];

  return (
    <>
      <Helmet>
        <title>Local SEO Services for USA & Canada Businesses | GrowVertex</title>
        <meta
          name="description"
          content="Local SEO automation for businesses in USA & Canada. Rank higher in Google Maps, optimize Google Business Profile, automate reviews. Drive more local customers to your business."
        />
        <meta
          name="keywords"
          content="local SEO services, Google Business Profile optimization, local SEO automation, Google Maps ranking, local search optimization"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Local SEO Services',
            provider: {
              '@type': 'Organization',
              name: 'GrowVertex',
            },
            areaServed: ['US', 'CA'],
            description: 'Local SEO optimization services for Google Maps and local search rankings',
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 text-white">
              <span className="text-gradient">Local SEO Automation</span>
              <br />
              for USA & Canada
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Dominate Google Maps and local search results. Automated optimization for your Google Business Profile,
              citations, reviews, and local rankings.
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold text-lg px-8">
                Get Free Local SEO Audit <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Complete <span className="text-gradient">Local SEO Solution</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass card-hover p-6 border-gray-700">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center mb-4">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">
              Drive <span className="text-gradient">More Local Customers</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="glass p-6 rounded-xl flex items-start space-x-4">
                  <Check className="text-[#10B981] mt-1 flex-shrink-0" size={24} />
                  <span className="text-lg text-white">{benefit}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/booking">
                <Button size="lg" className="bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold">
                  Start Ranking Higher Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LocalSEO;
