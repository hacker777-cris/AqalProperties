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
      icon: <Building2 className="h-5 w-5" />,
      title: "Property Management",
      description:
        "Comprehensive property oversight with cutting-edge technology and personalized service.",
      features: ["24/7 Maintenance", "Tenant Screening", "Financial Reporting"],
      color: "emerald",
    },
    {
      icon: <TrendingUp className="h-5 w-5" />,
      title: "Investment Advisory",
      description:
        "Strategic guidance to maximize your real estate investment returns and portfolio growth.",
      features: ["Market Analysis", "ROI Optimization", "Risk Assessment"],
      color: "blue",
    },
    {
      icon: <Key className="h-5 w-5" />,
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
      icon: <Shield className="h-5 w-5" />,
      title: "Asset Protection",
      description:
        "Comprehensive protection strategies to safeguard your valuable property investments.",
      features: ["Legal Compliance", "Insurance Management", "Risk Mitigation"],
      color: "cyan",
    },
    {
      icon: <Users className="h-5 w-5" />,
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
      icon: <BarChart3 className="h-5 w-5" />,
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
        glow: "from-emerald-500/10 to-emerald-600/10",
        border: "border-emerald-400/20",
        bg: "bg-emerald-500/5",
      },
      blue: {
        icon: `text-blue-400 ${isHovered ? "text-blue-300" : ""}`,
        glow: "from-blue-500/10 to-blue-600/10",
        border: "border-blue-400/20",
        bg: "bg-blue-500/5",
      },
      purple: {
        icon: `text-purple-400 ${isHovered ? "text-purple-300" : ""}`,
        glow: "from-purple-500/10 to-purple-600/10",
        border: "border-purple-400/20",
        bg: "bg-purple-500/5",
      },
      cyan: {
        icon: `text-cyan-400 ${isHovered ? "text-cyan-300" : ""}`,
        glow: "from-cyan-500/10 to-cyan-600/10",
        border: "border-cyan-400/20",
        bg: "bg-cyan-500/5",
      },
      teal: {
        icon: `text-teal-400 ${isHovered ? "text-teal-300" : ""}`,
        glow: "from-teal-500/10 to-teal-600/10",
        border: "border-teal-400/20",
        bg: "bg-teal-500/5",
      },
      indigo: {
        icon: `text-indigo-400 ${isHovered ? "text-indigo-300" : ""}`,
        glow: "from-indigo-500/10 to-indigo-600/10",
        border: "border-indigo-400/20",
        bg: "bg-indigo-500/5",
      },
    };
    return colors[color] || colors.emerald;
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-black overflow-hidden"
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/6 w-64 h-64 bg-emerald-500/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/6 w-72 h-72 bg-blue-500/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Minimal floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-1 h-1 bg-emerald-400/20 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-0.5 h-0.5 bg-blue-400/20 rounded-full animate-pulse delay-300"></div>
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-purple-400/20 rounded-full animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-emerald-300 text-xs font-medium">
              Premium Services
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            <span className="block">Full-Spectrum</span>
            <span className="block bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Property Solutions
            </span>
          </h2>

          <p className="text-base md:text-lg text-white/60 max-w-3xl mx-auto leading-relaxed font-light">
            From initial investment to ongoing management, we provide
            comprehensive services that elevate your property experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                {/* Card Container - Matching Navbar Aesthetic */}
                <div
                  className={`relative h-full p-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl transition-all duration-500 ${
                    isHovered
                      ? "bg-white/10 border-white/20 scale-[1.02] shadow-2xl shadow-black/10"
                      : "hover:bg-white/8"
                  }`}
                >
                  {/* Subtle animated gradient background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${colorClasses.glow} animate-pulse opacity-0 ${isHovered ? "opacity-100" : ""} transition-opacity duration-500 rounded-2xl`}
                  ></div>

                  {/* Dynamic Mouse Glow */}
                  {isHovered && (
                    <div
                      className="absolute inset-0 rounded-2xl opacity-30 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.1) 0%, transparent 50%)`,
                      }}
                    />
                  )}

                  {/* Icon Section */}
                  <div
                    className={`relative z-10 mb-5 transition-all duration-300 ${
                      isHovered ? "scale-110 -translate-y-0.5" : ""
                    }`}
                  >
                    <div
                      className={`inline-flex p-3 rounded-xl ${colorClasses.bg} ${colorClasses.border} border backdrop-blur-sm ${colorClasses.icon} shadow-lg`}
                    >
                      {service.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3
                      className={`text-lg font-bold text-white mb-3 transition-colors duration-300 ${
                        isHovered ? colorClasses.icon.split(" ")[0] : ""
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p className="text-sm text-white/60 mb-5 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className={`flex items-center text-xs text-white/50 transition-all duration-300 ${
                            isHovered ? "translate-x-1 text-white/70" : ""
                          }`}
                          style={{ transitionDelay: `${featureIndex * 50}ms` }}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full mr-3 transition-all duration-300 ${
                              isHovered ? colorClasses.bg : "bg-white/20"
                            }`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button - Minimal like navbar */}
                    <button
                      className={`group/btn flex items-center space-x-2 text-white/60 hover:text-white font-medium text-xs transition-all duration-300 ${
                        isHovered ? "translate-x-1" : ""
                      }`}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-0.5 transition-transform duration-300" />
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

