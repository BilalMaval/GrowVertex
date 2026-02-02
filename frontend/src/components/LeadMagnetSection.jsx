import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Download, Calculator, CheckSquare } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const LeadMagnetSection = () => {
  const [showForm, setShowForm] = useState({ show: false, type: '' });
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${BACKEND_URL}/api/lead-magnet`, {
        ...formData,
        resource_type: showForm.type,
      });

      toast.success('Success! Resource sent to your email.');
      setShowForm({ show: false, type: '' });
      setFormData({ name: '', email: '', company: '' });
    } catch (error) {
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
          <Card className="glass card-hover p-8 border-gray-700">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center mb-6">
              <Calculator className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">AI Automation ROI Calculator</h3>
            <p className="text-gray-400 mb-6">
              Calculate your potential savings and ROI from implementing AI automation in your business.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-300">
              <li className="flex items-start">
                <span className="text-[#00D9FF] mr-2">✓</span>
                Estimate cost savings in hours and dollars
              </li>
              <li className="flex items-start">
                <span className="text-[#00D9FF] mr-2">✓</span>
                Compare before/after automation scenarios
              </li>
              <li className="flex items-start">
                <span className="text-[#00D9FF] mr-2">✓</span>
                Get personalized recommendations
              </li>
            </ul>
            <Button
              onClick={() => setShowForm({ show: true, type: 'roi_calculator' })}
              className="w-full bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold"
            >
              <Download className="mr-2" size={18} />
              Download Free Calculator
            </Button>
          </Card>

          <Card className="glass card-hover p-8 border-gray-700">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center mb-6">
              <CheckSquare className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Local SEO Optimization Checklist</h3>
            <p className="text-gray-400 mb-6">
              Complete 50-point checklist to dominate Google Maps and local search rankings.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-300">
              <li className="flex items-start">
                <span className="text-[#00D9FF] mr-2">✓</span>
                Google Business Profile optimization steps
              </li>
              <li className="flex items-start">
                <span className="text-[#00D9FF] mr-2">✓</span>
                Citation building strategy
              </li>
              <li className="flex items-start">
                <span className="text-[#00D9FF] mr-2">✓</span>
                Review generation tactics
              </li>
            </ul>
            <Button
              onClick={() => setShowForm({ show: true, type: 'seo_checklist' })}
              className="w-full bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold"
            >
              <Download className="mr-2" size={18} />
              Download Free Checklist
            </Button>
          </Card>
        </div>

        {showForm.show && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="glass rounded-2xl p-8 max-w-md w-full border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-2">
                {showForm.type === 'roi_calculator' ? 'AI ROI Calculator' : 'SEO Checklist'}
              </h3>
              <p className="text-gray-400 mb-6">Enter your details to receive your free resource</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-white font-medium mb-2 block">Name *</label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-[#1B2B48] border-gray-700 text-white"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="text-white font-medium mb-2 block">Email *</label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-[#1B2B48] border-gray-700 text-white"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="text-white font-medium mb-2 block">Company (Optional)</label>
                  <Input
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="bg-[#1B2B48] border-gray-700 text-white"
                    placeholder="Your Company"
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    type="button"
                    onClick={() => setShowForm({ show: false, type: '' })}
                    variant="outline"
                    className="flex-1 border-gray-700 text-white hover:bg-gray-800"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-[#00D9FF] hover:bg-[#0EA5E9] text-[#0A1628] font-bold"
                  >
                    {isSubmitting ? 'Sending...' : 'Download Now'}
                  </Button>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LeadMagnetSection;
