import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { InlineWidget } from 'react-calendly';
import { Calendar, CheckCircle } from 'lucide-react';

const Booking = () => {
  const calendlyUrl = 'https://calendly.com/'; // Replace with actual Calendly URL

  useEffect(() => {
    // Track page view
    console.log('Booking page viewed');
  }, []);

  return (
    <>
      <Helmet>
        <title>Schedule Free Consultation | AI Automation Audit | GrowVertex</title>
        <meta
          name="description"
          content="Schedule a free consultation with GrowVertex. Get a custom AI automation strategy for your local business. Serving USA & Canada."
        />
        <meta name="keywords" content="schedule consultation, free automation audit, AI automation consultation" />
      </Helmet>

      {/* Hero */}
      <section className="gradient-bg pt-32 pb-12">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#10B981] flex items-center justify-center mx-auto mb-6">
              <Calendar className="text-white" size={32} />
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 text-white">
              Schedule Your <span className="text-gradient">Free Consultation</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Get a personalized AI automation strategy for your local business. No commitment required.
            </p>

            {/* What to Expect */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                'Free automation audit',
                'Custom strategy session',
                'ROI projections',
              ].map((item, index) => (
                <div key={index} className="glass p-4 rounded-xl flex items-center space-x-3">
                  <CheckCircle className="text-[#10B981] flex-shrink-0" size={20} />
                  <span className="text-white font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calendly Widget */}
      <section className="section-padding bg-[#050B14]">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="glass rounded-2xl p-8 border-gray-700" data-testid="calendly-widget-container">
              <div className="bg-white rounded-xl overflow-hidden" style={{ minHeight: '700px' }}>
                {/* Replace with your actual Calendly URL */}
                <InlineWidget
                  url="https://calendly.com/your-link"
                  styles={{ height: '700px', width: '100%' }}
                  pageSettings={{
                    backgroundColor: 'ffffff',
                    hideEventTypeDetails: false,
                    hideLandingPageDetails: false,
                    primaryColor: '00D9FF',
                    textColor: '0A1628',
                  }}
                />
                
                {/* Fallback if Calendly URL not configured */}
                <div className="p-12 text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Calendly Integration Placeholder
                  </h3>
                  <p className="text-gray-600 mb-6">
                    To enable booking, please update the Calendly URL in /app/frontend/src/pages/Booking.jsx
                  </p>
                  <p className="text-sm text-gray-500">
                    Get your Calendly link from your Calendly account and replace the placeholder URL.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Alternative */}
            <div className="mt-12 text-center">
              <p className="text-gray-400 mb-4">Prefer to reach out directly?</p>
              <a
                href="mailto:info@growvertex.online"
                className="text-[#00D9FF] hover:text-[#0EA5E9] font-semibold underline"
              >
                info@growvertex.online
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Booking;
