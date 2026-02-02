import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Globe, Smartphone, Zap, Search, Code, Shield, ArrowRight, Check } from 'lucide-react';

const WebsiteDevelopment = () => {
  const features = [
    {
      icon: Globe,
      title: 'SEO-Optimized Architecture',
      description: 'Built from the ground up for search engines. Clean code, fast loading, proper schema markup, and SEO best practices.',
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Responsive designs that look perfect on all devices. 70% of local searches happen on mobile - we optimize for that.',
    },
    {
      icon: Zap,
      title: 'Automation-Ready',
      description: 'Integrated lead capture forms, chatbots, CRM connections, and automated workflows built into your website.',
    },
    {
      icon: Search,
      title: 'Local SEO Integration',
      description: 'Location-based content, Google Maps integration, schema markup for local business, and optimized meta tags.',
    },
    {
      icon: Code,
      title: 'Fast Performance',
      description: 'Optimized for speed with lazy loading, image compression, and efficient code. Fast sites rank higher and convert better.',
    },
    {
      icon: Shield,
      title: 'Secure & Maintained',
      description: 'SSL certificates, security updates, backups, and ongoing maintenance included. Your site stays fast and secure.',
    },
  ];

  const benefits = [
    'Conversion-optimized design that turns visitors into customers',
    'Built-in lead capture and automation systems',
    'Mobile-responsive for all screen sizes',
    'Fast loading speeds improve rankings & conversions',
    'SEO-ready with proper technical foundation',
    'Ongoing support and performance optimization',
  ];

  return (
    <>
      <Helmet>
        <title>Website Development with SEO & Automation | USA & Canada | GrowVertex</title>
        <meta
          name="description"
          content="Custom website development for local businesses in USA & Canada. SEO-optimized, mobile-responsive, with built-in automation. Drive more leads and conversions."
        />
        <meta
          name="keywords"
          content="website development, SEO website design, mobile responsive website, local business website, conversion optimization"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Website Development Services',
            provider: {
              '@type': 'Organization',
              name: 'GrowVertex',
            },
            areaServed: ['US', 'CA'],
            description: 'SEO-optimized website development with automation integration for local businesses',
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 text-white">
              <span className="text-gradient">SEO-Optimized Websites</span>
              <br />
              Built for Automation
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Conversion-focused websites designed to generate leads. Fast, mobile-responsive, SEO-ready, with
              integrated automation systems.
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold text-lg px-8">
                Get Free Website Consultation <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            <span className="text-gradient">Professional Websites</span> That Convert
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
              Websites That <span className="text-gradient">Drive Results</span>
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
                  Start Your Project Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WebsiteDevelopment;
