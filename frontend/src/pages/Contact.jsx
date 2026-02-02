import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Contact = () => {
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
      toast.success("Thank you! We'll contact you within 24 hours.");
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

  return (
    <>
      <Helmet>
        <title>Contact Us | Get Free Consultation | GrowVertex</title>
        <meta
          name="description"
          content="Contact GrowVertex for AI automation, local SEO, and business automation services. Free consultation available for businesses in USA & Canada."
        />
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 text-white">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Ready to automate your business? Let's discuss how we can help you achieve your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Contact Information</h2>
                <p className="text-gray-400 mb-8">
                  Get in touch with us for a free consultation. We're here to help your business grow with AI automation.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="glass p-6 border-gray-700">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center flex-shrink-0">
                      <Mail className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">Email</h3>
                      <a
                        href="mailto:info@growvertex.online"
                        className="text-[#00D9FF] hover:text-[#0EA5E9] transition-colors"
                      >
                        info@growvertex.online
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="glass p-6 border-gray-700">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">WhatsApp</h3>
                      <a
                        href="https://wa.me/19027078554"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#00D9FF] hover:text-[#0EA5E9] transition-colors"
                      >
                        +1 (902) 707-8554
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="glass p-6 border-gray-700">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">Address</h3>
                      <p className="text-gray-400">
                        1001 S. Main St. STE 500<br />
                        Kalispell, MT 59901<br />
                        United States
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="glass p-6 border-gray-700">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center flex-shrink-0">
                      <Clock className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">Business Hours</h3>
                      <p className="text-gray-400">
                        Monday - Friday: 9:00 AM - 6:00 PM EST<br />
                        Saturday - Sunday: Closed
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="glass p-8 border-gray-700">
                <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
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
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
