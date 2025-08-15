import React, { useState, useEffect, useRef } from "react";
import {
  Building2,
  TrendingUp,
  Shield,
  Users,
  Key,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const Services = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e, cardIndex) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const services = [
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Property Management",
      description:
        "Comprehensive property oversight with cutting-edge technology and personalized service.",
      features: ["24/7 Maintenance", "Tenant Screening", "Financial Reporting"],
      color: "emerald",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Investment Advisory",
      description:
        "Strategic guidance to maximize your real estate investment returns and portfolio growth.",
      features: ["Market Analysis", "ROI Optimization", "Risk Assessment"],
      color: "blue",
    },
    {
      icon: <Key className="h-8 w-8" />,
      title: "Property Sales",
      description:
        "Expert sales services with market insights and premium marketing strategies.",
      features: [
        "Premium Marketing",
        "Price Optimization",
        "Expert Negotiation",
      ],
      color: "purple",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Asset Protection",
      description:
        "Comprehensive protection strategies to safeguard your valuable property investments.",
      features: ["Legal Compliance", "Insurance Management", "Risk Mitigation"],
      color: "cyan",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Tenant Relations",
      description:
        "Building lasting relationships between property owners and tenants for mutual success.",
      features: [
        "Conflict Resolution",
        "Communication Hub",
        "Satisfaction Tracking",
      ],
      color: "teal",
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Market Intelligence",
      description:
        "Data-driven insights and analytics to inform your property decisions and strategies.",
      features: [
        "Market Trends",
        "Competitive Analysis",
        "Performance Metrics",
      ],
      color: "indigo",
    },
  ];

  const getColorClasses = (color, isHovered) => {
    const colors = {
      emerald: {
        icon: `text-emerald-400 ${isHovered ? "text-emerald-300" : ""}`,
        glow: "from-emerald-500/20 to-emerald-600/20",
        border: "border-emerald-400/30",
        bg: "bg-emerald-500/10",
      },
      blue: {
        icon: `text-blue-400 ${isHovered ? "text-blue-300" : ""}`,
        glow: "from-blue-500/20 to-blue-600/20",
        border: "border-blue-400/30",
        bg: "bg-blue-500/10",
      },
      purple: {
        icon: `text-purple-400 ${isHovered ? "text-purple-300" : ""}`,
        glow: "from-purple-500/20 to-purple-600/20",
        border: "border-purple-400/30",
        bg: "bg-purple-500/10",
      },
      cyan: {
        icon: `text-cyan-400 ${isHovered ? "text-cyan-300" : ""}`,
        glow: "from-cyan-500/20 to-cyan-600/20",
        border: "border-cyan-400/30",
        bg: "bg-cyan-500/10",
      },
      teal: {
        icon: `text-teal-400 ${isHovered ? "text-teal-300" : ""}`,
        glow: "from-teal-500/20 to-teal-600/20",
        border: "border-teal-400/30",
        bg: "bg-teal-500/10",
      },
      indigo: {
        icon: `text-indigo-400 ${isHovered ? "text-indigo-300" : ""}`,
        glow: "from-indigo-500/20 to-indigo-600/20",
        border: "border-indigo-400/30",
        bg: "bg-indigo-500/10",
      },
    };
    return colors[color] || colors.emerald;
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-32 bg-gradient-to-br from-slate-950 via-slate-900 to-black overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/6 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/6 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Floating geometric elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-emerald-400/30 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-bounce delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ease-out ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-6">
            <span className="inline-block px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-emerald-300 text-sm font-medium">
              Premium Services
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[0.9]">
            <span className="block">Full-Spectrum</span>
            <span className="block bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Property Solutions
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed font-light">
            From initial investment to ongoing management, we provide
            comprehensive services that elevate your property experience and
            maximize your returns.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const isHovered = hoveredCard === index;
            const colorClasses = getColorClasses(service.color, isHovered);

            return (
              <div
                key={index}
                className={`group relative overflow-hidden transition-all duration-700 ease-out ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onMouseMove={(e) => handleMouseMove(e, index)}
              >
                {/* Card Container */}
                <div
                  className={`relative h-full p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl transition-all duration-500 ${
                    isHovered
                      ? "bg-white/15 border-white/30 scale-[1.02] shadow-2xl"
                      : "hover:bg-white/12"
                  }`}
                >
                  {/* Dynamic Gradient Background */}
                  {isHovered && (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${colorClasses.glow} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                      style={{
                        background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.1) 0%, transparent 50%)`,
                      }}
                    />
                  )}

                  {/* Icon Section */}
                  <div
                    className={`relative z-10 mb-8 transition-all duration-300 ${
                      isHovered ? "scale-110 -translate-y-1" : ""
                    }`}
                  >
                    <div
                      className={`inline-flex p-4 rounded-2xl ${colorClasses.bg} ${colorClasses.border} border backdrop-blur-sm ${colorClasses.icon}`}
                    >
                      {service.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3
                      className={`text-2xl font-bold text-white mb-4 transition-colors duration-300 ${
                        isHovered ? colorClasses.icon.split(" ")[0] : ""
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p className="text-white/70 mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className={`flex items-center text-sm text-white/60 transition-all duration-300 ${
                            isHovered ? "translate-x-2 text-white/80" : ""
                          }`}
                          style={{ transitionDelay: `${featureIndex * 50}ms` }}
                        >
                          <div
                            className={`w-2 h-2 rounded-full mr-4 transition-all duration-300 ${
                              isHovered ? colorClasses.bg : "bg-white/20"
                            }`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <button
                      className={`group/btn flex items-center space-x-2 text-white/70 hover:text-white font-medium text-sm transition-all duration-300 ${
                        isHovered ? "translate-x-2" : ""
                      }`}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

