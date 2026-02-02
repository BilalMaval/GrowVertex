import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Users, Mail, Calendar, TrendingUp, Target, Workflow, ArrowRight, Check } from 'lucide-react';

const CRMAutomation = () => {
  const features = [
    {
      icon: Users,
      title: 'CRM Integration & Setup',
      description: 'Integrate with leading CRMs (HubSpot, Salesforce, Zoho). Custom configurations for your sales process.',
    },
    {
      icon: Mail,
      title: 'Email Marketing Automation',
      description: 'Automated email campaigns, drip sequences, and personalized messaging based on customer behavior.',
    },
    {
      icon: Calendar,
      title: 'Appointment Automation',
      description: 'Smart scheduling systems with automated reminders, follow-ups, and no-show reduction.',
    },
    {
      icon: TrendingUp,
      title: 'Sales Pipeline Automation',
      description: 'Automated lead scoring, routing, and nurturing. Move deals through your pipeline automatically.',
    },
    {
      icon: Target,
      title: 'Customer Segmentation',
      description: 'Intelligent customer segmentation based on behavior, preferences, and engagement. Personalized at scale.',
    },
    {
      icon: Workflow,
      title: 'Custom Workflow Automation',
      description: 'Build custom workflows for any business process. If-then logic, triggers, and multi-channel automation.',
    },
  ];

  const benefits = [
    'Never lose a lead in the cracks',
    'Respond to inquiries within minutes automatically',
    'Personalized customer communication at scale',
    'Free up 15-20 hours per week per sales rep',
    'Increase conversion rates by 25-40%',
    'Complete visibility into your sales pipeline',
  ];

  return (
    <>
      <Helmet>
        <title>CRM & Marketing Automation Services | USA & Canada | GrowVertex</title>
        <meta
          name="description"
          content="CRM automation for local businesses in USA & Canada. Automate email marketing, sales workflows, customer follow-ups, and lead nurturing. Increase conversions by 40%."
        />
        <meta
          name="keywords"
          content="CRM automation, marketing automation, email automation, sales automation, customer relationship management"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'CRM & Marketing Automation',
            provider: {
              '@type': 'Organization',
              name: 'GrowVertex',
            },
            areaServed: ['US', 'CA'],
            description: 'CRM and marketing automation services for local businesses',
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 text-white">
              <span className="text-gradient">CRM & Marketing Automation</span>
              <br />
              for Local Businesses
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Automate your entire customer journey from first contact to repeat customer. Integrate your CRM, automate
              follow-ups, and scale your sales operations.
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold text-lg px-8">
                Get Free CRM Automation Audit <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Complete <span className="text-gradient">CRM Automation</span>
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
              Scale <span className="text-gradient">Your Sales Operations</span>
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
                  Automate Your CRM Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CRMAutomation;
