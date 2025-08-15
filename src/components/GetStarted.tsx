import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const GetStarted = () => {
  const benefits = [
    "Expert market analysis and property evaluation",
    "Personalized investment strategy development",
    "24/7 property management and support",
    "Transparent reporting and communication",
    "Proven track record of client success"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjIiLz48L2c+PC9zdmc+')] opacity-30"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Partner with Us for
              <span className="block text-emerald-200">Elevated Returns</span>
            </h2>
            
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Join hundreds of satisfied clients who trust Aqal Properties to manage, 
              grow, and protect their real estate investments. Experience the difference 
              of working with industry leaders.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-emerald-300 mr-3 flex-shrink-0" />
                  <span className="text-emerald-50">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-white text-emerald-700 hover:bg-emerald-50 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2">
                Start Your Journey
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300">
                Schedule Consultation
              </button>
            </div>
          </div>

          {/* Stats/Visual */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-emerald-200 mb-2">$2.4B+</div>
                  <div className="text-emerald-100">Assets Managed</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-emerald-200 mb-2">1,200+</div>
                  <div className="text-emerald-100">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-emerald-200 mb-2">15%</div>
                  <div className="text-emerald-100">Avg. ROI Increase</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-emerald-200 mb-2">24/7</div>
                  <div className="text-emerald-100">Support Available</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center bg-emerald-500/20 border border-emerald-400/30 px-6 py-3 rounded-full">
                  <span className="w-2 h-2 bg-emerald-300 rounded-full mr-2 animate-pulse"></span>
                  <span className="text-emerald-200 font-semibold">Growing Portfolio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;