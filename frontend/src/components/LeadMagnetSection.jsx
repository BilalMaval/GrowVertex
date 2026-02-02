import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Download, Calculator, CheckSquare, X } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const LeadMagnetSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resources = [
    {
      id: 'roi_calculator',
      title: 'AI Automation ROI Calculator',
      description: 'Calculate your potential savings and ROI from implementing AI automation in your business.',
      icon: Calculator,
      benefits: [
        'Estimate cost savings in hours and dollars',
        'Compare before/after automation scenarios',
        'Get personalized recommendations',
        'Shareable results PDF',
      ],
    },
    {
      id: 'seo_checklist',
      title: 'Local SEO Optimization Checklist',
      description: 'Complete 50-point checklist to dominate Google Maps and local search rankings.',
      icon: CheckSquare,
      benefits: [
        'Google Business Profile optimization steps',
        'Citation building strategy',
        'Review generation tactics',
        'Technical SEO checklist',
      ],
    },
  ];

  const handleDownloadClick = (resource) => {
    setSelectedResource(resource);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${BACKEND_URL}/api/lead-magnet`, {
        ...formData,
        resource_type: selectedResource.id,
      });

      toast.success('Success! Check your email for the download link.');
      
      // Simulate download
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = `#download-${selectedResource.id}`;
        link.download = `GrowVertex-${selectedResource.id}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 500);

      setIsModalOpen(false);
      setFormData({ name: '', email: '', company: '' });
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section data-testid="lead-magnet-section" className="section-padding bg-[#050B14]">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Free <span className="text-gradient">Resources</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Download our free tools to kickstart your automation and SEO journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {resources.map((resource) => (
            <Card
              key={resource.id}
              data-testid={`lead-magnet-${resource.id}`}
              className="glass card-hover p-8 border-gray-700"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center mb-6">
                <resource.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{resource.title}</h3>
              <p className="text-gray-400 mb-6">{resource.description}</p>
              
              <ul className="space-y-2 mb-6">
                {resource.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-2 text-gray-300 text-sm">
                    <Download className="text-[#00D9FF] mt-0.5 flex-shrink-0" size={16} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <Button
                data-testid={`download-${resource.id}-button`}
                onClick={() => handleDownloadClick(resource)}
                className="w-full bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold"
              >
                <Download className="mr-2" size={18} />
                Download Free Resource
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Download Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="glass border-gray-700 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white">
              {selectedResource?.title}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Enter your details to receive your free resource
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <label htmlFor="lead-name" className="text-white font-medium mb-2 block">
                Name *
              </label>
              <Input
                id="lead-name"
                data-testid="lead-magnet-name-input"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#1B2B48] border-gray-700 text-white"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="lead-email" className="text-white font-medium mb-2 block">
                Email *
              </label>
              <Input
                id="lead-email"
                type="email"
                data-testid="lead-magnet-email-input"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-[#1B2B48] border-gray-700 text-white"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="lead-company" className="text-white font-medium mb-2 block">
                Company (Optional)
              </label>
              <Input
                id="lead-company"
                data-testid="lead-magnet-company-input"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="bg-[#1B2B48] border-gray-700 text-white"
                placeholder="Your Company"
              />
            </div>

            <Button
              type="submit"
              data-testid="lead-magnet-submit-button"
              disabled={isSubmitting}
              className="w-full bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold py-6"
            >
              {isSubmitting ? 'Processing...' : 'Download Now'}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              We respect your privacy. No spam, ever.
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default LeadMagnetSection;
