import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Bot, Zap, MessageSquare, Workflow, Clock, TrendingUp, ArrowRight, Check } from 'lucide-react';

const AIAutomation = () => {
  const features = [
    {
      icon: Bot,
      title: 'AI Chatbots & Virtual Assistants',
      description: 'Intelligent chatbots that handle customer inquiries 24/7, qualify leads, and route to the right team member automatically.',
    },
    {
      icon: Zap,
      title: 'Lead Capture Automation',
      description: 'Automatically capture leads from your website, social media, and ads. Instant notifications and CRM integration.',
    },
    {
      icon: MessageSquare,
      title: 'Automated Follow-Ups',
      description: 'Smart email and SMS sequences that nurture leads automatically. Personalized messages based on customer behavior.',
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Automate repetitive tasks: data entry, appointment scheduling, invoice generation, and report creation.',
    },
    {
      icon: Clock,
      title: 'Scheduling & Calendar Automation',
      description: 'Automated booking systems with smart calendar management, reminders, and no-show reduction.',
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Reporting',
      description: 'Real-time dashboards showing lead sources, conversion rates, and ROI. Automated weekly reports delivered to your inbox.',
    },
  ];

  const benefits = [
    'Reduce operational costs by 40-60%',
    'Respond to leads within seconds, not hours',
    'Handle 10x more customer inquiries with same staff',
    'Never miss a lead or follow-up opportunity',
    'Work smarter with data-driven insights',
    'Scale operations without hiring more staff',
  ];

  return (
    <>
      <Helmet>
        <title>AI Automation Services for Local Businesses | USA & Canada | GrowVertex</title>
        <meta
          name="description"
          content="AI automation services for local businesses in USA & Canada. Automate lead capture, chatbots, workflows, CRM, and customer follow-ups. Reduce costs by 60%, scale faster."
        />
        <meta
          name="keywords"
          content="AI automation, business automation services, local business automation, AI chatbot, workflow automation, lead generation automation"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'AI Automation Services',
            provider: {
              '@type': 'Organization',
              name: 'GrowVertex',
            },
            areaServed: ['US', 'CA'],
            description: 'AI automation solutions for local businesses including chatbots, workflow automation, and lead capture systems',
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 text-white">
              <span className="text-gradient">AI Automation Services</span>
              <br />
              for Local Businesses
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Automate lead capture, customer follow-ups, and repetitive workflows. Free up your team to focus on
              growth while AI handles the routine tasks.
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold text-lg px-8">
                Get Free Automation Audit <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Complete <span className="text-gradient">Automation Solutions</span>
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
              Why <span className="text-gradient">Automate Your Business</span>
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
                  Schedule Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AIAutomation;
