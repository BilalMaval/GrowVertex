import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { ArrowRight, Bot, TrendingUp, Globe, Users, Check, Zap, Target, BarChart } from 'lucide-react';
import LeadMagnetSection from '../components/LeadMagnetSection';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service_interest: 'AI Automation',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${BACKEND_URL}/api/contact`, formData);
      toast.success('Thank you! We\'ll contact you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        service_interest: 'AI Automation',
      });
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    {
      icon: Bot,
      title: 'AI Automation Services',
      description: 'Automate lead capture, follow-ups, and workflows. Reduce manual work by 70% with intelligent automation systems.',
      link: '/ai-automation',
      testId: 'service-card-ai',
    },
    {
      icon: TrendingUp,
      title: 'Local SEO Automation',
      description: 'Dominate Google Maps & local search. Automated optimization for your Google Business Profile and local rankings.',
      link: '/local-seo',
      testId: 'service-card-seo',
    },
    {
      icon: Globe,
      title: 'SEO-Optimized Websites',
      description: 'Conversion-focused websites built for automation. Fast, mobile-responsive, and designed to generate leads.',
      link: '/website-development',
      testId: 'service-card-web',
    },
    {
      icon: Users,
      title: 'CRM & Marketing Automation',
      description: 'Automated CRM workflows, email campaigns, and customer engagement systems that work 24/7.',
      link: '/crm-automation',
      testId: 'service-card-crm',
    },
  ];

  const benefits = [
    'Automated lead generation & follow-up systems',
    'AI-powered local SEO & Google Business Profile optimization',
    'CRM, chatbot, and workflow automation',
    'Conversion-optimized websites with built-in automation',
    'Real-time performance tracking and ROI measurement',
  ];

  const faqs = [
    {
      question: 'What is AI automation for local businesses?',
      answer: 'AI automation uses intelligent systems to handle repetitive tasks like lead capture, customer follow-ups, appointment scheduling, and data entry. For local businesses, this means automated lead generation from your website, instant responses via chatbots, automated email/SMS follow-ups, and CRM integration. It reduces manual work by 60-70% while improving response times and customer experience.',
    },
    {
      question: 'How does AI automation improve local SEO rankings?',
      answer: 'AI automation enhances local SEO through automated Google Business Profile optimization, consistent NAP (Name, Address, Phone) citations across directories, automated review monitoring and response, local keyword tracking, and competitor analysis. Our systems continuously optimize your local presence, helping you rank higher in Google Maps and local search results, driving more local customers to your business.',
    },
    {
      question: 'What is the typical ROI timeline for automation services?',
      answer: 'Most businesses see measurable results within 30-60 days. Lead capture automation typically shows immediate impact (1-2 weeks), local SEO improvements appear within 30-45 days, and full workflow automation ROI is realized in 2-3 months. On average, businesses reduce operational costs by 40% and increase lead conversion by 25-35% within the first quarter.',
    },
    {
      question: 'Which industries benefit most from AI automation?',
      answer: 'We specialize in local service businesses: home services (HVAC, plumbing, electrical), medical & dental practices, real estate agencies, law firms, contractors & construction, salons & spas, gyms & fitness centers, professional services (accounting, consulting), and multi-location businesses. Any business with repetitive customer interactions and lead follow-up processes benefits significantly from automation.',
    },
    {
      question: 'What automation tools and platforms do you work with?',
      answer: 'We integrate with leading platforms including: CRMs (HubSpot, Salesforce, Zoho, Pipedrive), Email Marketing (Mailchimp, ActiveCampaign, SendGrid), Chatbots (custom AI, Intercom, Drift), Scheduling (Calendly, Acuity), Google Business Profile API, Review platforms (Google, Yelp), and custom automation solutions. We select tools based on your specific business needs and existing tech stack.',
    },
    {
      question: 'How long does implementation take?',
      answer: 'Implementation timeline varies by complexity: Simple chatbot & form automation (1-2 weeks), Local SEO automation setup (2-3 weeks), Full CRM integration & workflows (3-4 weeks), Custom website with automation (4-6 weeks). We work in phases, delivering functional automation at each stage so you see value immediately, not just at project completion.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>AI Automation Services for Local Businesses | USA & Canada | GrowVertex</title>
        <meta
          name="description"
          content="AI automation agency specializing in local businesses across USA & Canada. Automate lead generation, local SEO, CRM workflows, and marketing. Reduce costs by 40%, increase conversions by 35%."
        />
        <meta
          name="keywords"
          content="AI automation services, local business automation, AI automation agency USA, AI automation agency Canada, marketing automation, CRM automation, local SEO automation"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'GrowVertex',
            url: 'https://www.growvertex.online',
            logo: 'https://www.growvertex.online/logo.png',
            description: 'AI Automation Agency for Local Businesses in USA & Canada',
            address: {
              '@type': 'PostalAddress',
              addressCountry: ['US', 'CA'],
            },
            areaServed: ['US', 'CA'],
            serviceType: [
              'AI Automation Services',
              'Local SEO Services',
              'CRM Automation',
              'Website Development',
            ],
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section data-testid="hero-section" className="gradient-bg pt-32 pb-20 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
                <span className="text-white">AI Automation Services for</span>
                <br />
                <span className="text-gradient">Local Businesses</span>
                <br />
                <span className="text-white text-4xl sm:text-5xl lg:text-6xl">in USA & Canada</span>
              </h1>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                Automate lead capture, customer follow-ups, and marketing workflows. Boost local SEO rankings.
                Scale your operations without adding staff. Reduce costs by 40% while growing revenue.
              </p>
            </div>

            <div
              className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
              style={{ animationDelay: '0.4s' }}
            >
              <Link to="/booking">
                <Button
                  data-testid="hero-primary-cta"
                  size="lg"
                  className="btn-hover-effect bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold text-lg px-8 py-6"
                >
                  Get Free Automation Audit <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <a href="#services">
                <Button
                  data-testid="hero-secondary-cta"
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#0A1628] font-semibold text-lg px-8 py-6"
                >
                  See How Automation Works
                </Button>
              </a>
            </div>

            {/* Value Points */}
            <div
              className="animate-fade-in-up grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
              style={{ animationDelay: '0.6s' }}
            >
              {[
                { icon: Zap, text: '70% Less Manual Work' },
                { icon: Target, text: 'Higher Local Rankings' },
                { icon: BarChart, text: '35% More Conversions' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="glass p-4 rounded-xl flex items-center justify-center space-x-3"
                >
                  <item.icon className="text-[#00D9FF]" size={24} />
                  <span className="text-white font-semibold">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" data-testid="services-section" className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="text-gradient">AI Automation Services</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive automation solutions designed specifically for local businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                data-testid={service.testId}
                className="glass card-hover p-8 border-gray-700"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center mb-6">
                  <service.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                <Link to={service.link}>
                  <Button
                    variant="ghost"
                    className="text-[#00D9FF] hover:text-[#0EA5E9] hover:bg-transparent p-0 font-semibold"
                  >
                    Learn More <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - E-E-A-T Optimized */}
      <section data-testid="about-section" className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 text-center">
              Why <span className="text-gradient">GrowVertex</span>
            </h2>

            <div className="glass p-8 rounded-2xl space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-[#00D9FF] mb-3">Experience</h3>
                <p className="text-gray-300 leading-relaxed">
                  We've implemented AI automation systems across hundreds of local businesses in the USA and Canada,
                  solving real operational challenges: overwhelming lead volumes, slow response times, inconsistent
                  follow-up, and wasted staff hours on repetitive tasks. Our hands-on implementation experience
                  spans diverse industries from home services to professional practices, delivering measurable
                  efficiency gains and revenue growth.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#00D9FF] mb-3">Expertise</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our team specializes in four core automation domains: AI workflow automation (lead capture,
                  qualification, routing), local SEO automation for Google Maps and organic search, CRM and marketing
                  automation systems integration, and automation-ready website architecture. We leverage
                  industry-standard tools and best practices while building custom solutions tailored to each
                  business's unique processes and goals.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#00D9FF] mb-3">Authoritativeness</h3>
                <p className="text-gray-300 leading-relaxed">
                  As a strategic automation partner, we guide local businesses through complete digital
                  transformation. We don't just implement software—we redesign workflows, eliminate bottlenecks, and
                  build scalable systems that grow with your business. Our consultative approach ensures automation
                  serves your business strategy, not the other way around.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#00D9FF] mb-3">Trustworthiness</h3>
                <p className="text-gray-300 leading-relaxed">
                  Transparency is our foundation. Every automation system includes measurable KPIs, detailed reporting
                  dashboards, and regular performance reviews. Our clients see exactly what's working, what needs
                  optimization, and the ROI of every automation investment. We build long-term partnerships focused on
                  sustainable growth across the USA and Canada markets.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">What You Get</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="text-[#10B981] mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section data-testid="faq-section" className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-center">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 text-center">
              Everything you need to know about AI automation for local businesses
            </p>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass border-gray-700 px-6 rounded-xl"
                  data-testid={`faq-item-${index}`}
                >
                  <AccordionTrigger className="text-left text-white font-semibold hover:text-[#00D9FF] py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <LeadMagnetSection />

      {/* Contact Form Section */}
      <section data-testid="contact-section" className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Ready to <span className="text-gradient">Automate Your Business?</span>
              </h2>
              <p className="text-xl text-gray-300">
                Get a free consultation and automation strategy tailored to your business
              </p>
            </div>

            <Card className="glass p-8 border-gray-700">
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="text-white font-medium mb-2 block">
                      Name *
                    </label>
                    <Input
                      id="name"
                      data-testid="contact-name-input"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[#1B2B48] border-gray-700 text-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-white font-medium mb-2 block">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      data-testid="contact-email-input"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#1B2B48] border-gray-700 text-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="text-white font-medium mb-2 block">
                      Phone
                    </label>
                    <Input
                      id="phone"
                      data-testid="contact-phone-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-[#1B2B48] border-gray-700 text-white"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="text-white font-medium mb-2 block">
                      Company
                    </label>
                    <Input
                      id="company"
                      data-testid="contact-company-input"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="bg-[#1B2B48] border-gray-700 text-white"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="text-white font-medium mb-2 block">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    data-testid="contact-service-select"
                    value={formData.service_interest}
                    onChange={(e) => setFormData({ ...formData, service_interest: e.target.value })}
                    className="w-full bg-[#1B2B48] border border-gray-700 text-white rounded-lg px-3 py-2"
                  >
                    <option>AI Automation</option>
                    <option>Local SEO</option>
                    <option>Website Development</option>
                    <option>CRM Automation</option>
                    <option>Full Package</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="text-white font-medium mb-2 block">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    data-testid="contact-message-textarea"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-[#1B2B48] border-gray-700 text-white min-h-32"
                    placeholder="Tell us about your business and automation needs..."
                  />
                </div>

                <Button
                  type="submit"
                  data-testid="contact-submit-button"
                  disabled={isSubmitting}
                  className="w-full bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold text-lg py-6"
                >
                  {isSubmitting ? 'Submitting...' : 'Get Free Consultation'}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
