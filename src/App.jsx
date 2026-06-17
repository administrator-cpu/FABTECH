import React, { useState, useEffect } from 'react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('it');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const integrationTypes = {
    it: {
      title: "IT & Cloud Integration",
      description: "Unifying enterprise software like ERPs, CRMs, cybersecurity tools, and networking hardware into a seamless ecosystem.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      color: "from-coral-500 to-red-400",
      bgLight: "bg-coral-50",
      textColor: "text-coral-600",
      borderColor: "border-coral-200"
    },
    industrial: {
      title: "Industrial & OT Integration",
      description: "Merging the physical factory floor — robotics, PLCs, sensors — with business intelligence software for Industry 4.0.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: "from-amber-500 to-orange-400",
      bgLight: "bg-amber-50",
      textColor: "text-amber-600",
      borderColor: "border-amber-200"
    },
    av: {
      title: "AV & Building Automation",
      description: "Centralizing HVAC, lighting, security cameras, and audiovisual systems into one intelligent control plane.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      color: "from-fuchsia-500 to-pink-400",
      bgLight: "bg-fuchsia-50",
      textColor: "text-fuchsia-600",
      borderColor: "border-fuchsia-200"
    }
  };

  const services = [
    {
      step: "01",
      title: "Solution Design",
      description: "Architecting custom IT or operational setups to fit specific business needs with vendor-neutral precision.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      gradient: "from-coral-500 to-red-400",
      bgLight: "bg-coral-50",
      textColor: "text-coral-600"
    },
    {
      step: "02",
      title: "System Linking",
      description: "Connecting on-premises servers, cloud platforms, and third-party APIs so they communicate flawlessly.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
      gradient: "from-violet-500 to-purple-400",
      bgLight: "bg-violet-50",
      textColor: "text-violet-600"
    },
    {
      step: "03",
      title: "Migration",
      description: "Moving legacy data and workloads over to modern, updated platforms with zero downtime.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
      ),
      gradient: "from-amber-500 to-orange-400",
      bgLight: "bg-amber-50",
      textColor: "text-amber-600"
    },
    {
      step: "04",
      title: "Testing & Support",
      description: "Troubleshooting errors, validating performance, and providing ongoing system maintenance.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      gradient: "from-fuchsia-500 to-pink-400",
      bgLight: "bg-fuchsia-50",
      textColor: "text-fuchsia-600"
    }
  ];

  const stats = [
    { value: '40%', label: 'Average cost reduction', icon: '↓' },
    { value: '3x', label: 'Faster deployment', icon: '⚡' },
    { value: '99.9%', label: 'System uptime', icon: '✓' }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        .font-sans { font-family: 'Inter', system-ui, sans-serif; }
        .bg-coral-50 { background-color: #fff5f5; }
        .bg-coral-100 { background-color: #ffe0e0; }
        .text-coral-500 { color: #ff6b6b; }
        .text-coral-600 { color: #ee5a5a; }
        .from-coral-500 { --tw-gradient-from: #ff6b6b; }
        .to-red-400 { --tw-gradient-to: #ff8787; }
        .border-coral-100 { border-color: #ffe0e0; }
        .border-coral-200 { border-color: #ffc9c9; }
        .shadow-coral-500\/20 { box-shadow: 0 10px 30px -10px rgba(255, 107, 107, 0.2); }
        .shadow-coral-500\/25 { box-shadow: 0 15px 40px -15px rgba(255, 107, 107, 0.25); }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/98 backdrop-blur-lg border-b border-gray-100 shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-coral-500 to-red-400 rounded-xl flex items-center justify-center shadow-lg shadow-coral-500/20">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-black tracking-tight">Fab<span className="text-coral-500">Tech</span></span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-600">
            <a href="#services" className="px-4 py-2 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-all">Services</a>
            <a href="#integration" className="px-4 py-2 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-all">Solutions</a>
            <a href="#why-us" className="px-4 py-2 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-all">Why Us</a>
            {/* <button className="ml-3 bg-coral-500 hover:bg-red-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-coral-500/20 hover:shadow-lg hover:shadow-coral-500/25">
              Get in Touch
            </button> */}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 space-y-3">
            <a href="#services" className="block px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600">Services</a>
            <a href="#integration" className="block px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600">Solutions</a>
            <a href="#why-us" className="block px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600">Why Us</a>
            <button className="w-full bg-coral-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold">
              Get in Touch
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex ">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-coral-50 via-white to-amber-50" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-coral-100 to-transparent rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-amber-100 to-transparent rounded-full blur-3xl opacity-30" />
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #ff6b6b10 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl  px-6 pt-28 pb-20 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-coral-100 rounded-full px-5 py-2 text-sm font-semibold text-coral-600 mb-8 shadow-sm">
              <span className="w-2 h-2 bg-coral-500 rounded-full animate-pulse" />
              Vendor-Neutral Technology Partners
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight mb-6 text-gray-900">
              We connect
              <br />
              <span className="bg-gradient-to-r from-coral-500 via-red-400 to-amber-400 bg-clip-text text-transparent">
                everything
              </span>
            </h1>
            
            <p className="text-xl text-gray-500 leading-relaxed mb-10 max-w-xl font-medium">
              System integrators managing the complete lifecycle — from architecture and migration to ongoing support — so your technology works as one.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-4 rounded-2xl transition-all flex items-center gap-3 group shadow-xl shadow-gray-900/10 hover:shadow-2xl hover:shadow-gray-900/20">
                Explore Solutions
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="border-2 border-gray-200 text-gray-700 font-semibold px-8 py-4 rounded-2xl hover:border-coral-200 hover:text-coral-500 transition-all hover:bg-coral-50">
                View Case Studies →
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-gray-100">
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-black text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-500 font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-coral-50 text-coral-600 text-sm font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">Core Functions</span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">What We Do</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Managing the entire lifecycle of your technology projects with precision and expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white border-2 border-gray-100 rounded-3xl p-8 hover:border-coral-200 hover:shadow-2xl hover:shadow-coral-500/5 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="text-gray-300 text-sm font-bold mb-6">{service.step}</div>
                <div className={`w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Types Section */}
      <section id="integration" className="py-24 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-violet-50 text-violet-600 text-sm font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">Specializations</span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Integration Domains</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Expertise across the full spectrum of enterprise technology integration.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {Object.keys(integrationTypes).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-8 py-4 rounded-2xl text-sm font-bold transition-all duration-300 ${
                  activeTab === key
                    ? 'bg-gray-900 text-white shadow-xl shadow-gray-900/10'
                    : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-white border-2 border-gray-200 hover:border-gray-300'
                }`}
              >
                {integrationTypes[key].title.split('&')[0].trim()}
              </button>
            ))}
          </div>

          <div className="max-w-5xl mx-auto">
            <div className={`bg-white border-2 ${integrationTypes[activeTab].borderColor} rounded-3xl p-12 md:p-16 shadow-sm hover:shadow-md transition-shadow`}>
              <div className="flex flex-col md:flex-row gap-10 items-start">
                <div className={`w-20 h-20 bg-gradient-to-br ${integrationTypes[activeTab].color} rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg`}>
                  {integrationTypes[activeTab].icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-4 text-gray-900">{integrationTypes[activeTab].title}</h3>
                  <p className="text-gray-500 text-lg leading-relaxed mb-8">{integrationTypes[activeTab].description}</p>
                  <div className="flex flex-wrap gap-3">
                    {['ERP Systems', 'CRM Platforms', 'Cloud Services', 'Security Tools', 'API Gateway', 'Data Pipeline'].map((tag) => (
                      <span key={tag} className={`text-sm font-semibold ${integrationTypes[activeTab].bgLight} ${integrationTypes[activeTab].textColor} rounded-xl px-4 py-2`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="inline-block bg-amber-50 text-amber-600 text-sm font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">Why FabTech</span>
              <h2 className="text-5xl md:text-6xl font-black leading-tight text-gray-900 mb-8">
                One partner,
                <span className="block bg-gradient-to-r from-amber-500 to-coral-500 bg-clip-text text-transparent">
                  endless efficiency
                </span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-10">
                Instead of purchasing and managing disjointed technology from multiple vendors, businesses hire us as a single point of contact — saving time, reducing costs, and ensuring vendor-neutral scalability.
              </p>
              
              <div className="space-y-4">
                {[
                  { value: '40%', label: 'Average cost reduction' },
                  { value: '3x', label: 'Faster deployment time' },
                  { value: '99.9%', label: 'System uptime guarantee' }
                ].map((stat, i) => (
                  <div key={i} className="flex items-center gap-5 bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 hover:border-amber-200 transition-all hover:shadow-md">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-coral-400 rounded-xl flex items-center justify-center text-white font-black text-lg">
                      {stat.value}
                    </div>
                    <span className="text-gray-700 font-semibold">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white border-2 border-gray-100 rounded-3xl p-10 shadow-sm">
                <div className="space-y-8">
                  {[
                    { 
                      title: 'Vendor Neutral', 
                      desc: 'We recommend what\'s best for you, not what earns us the highest margin.',
                      icon: '🎯'
                    },
                    { 
                      title: 'End-to-End Ownership', 
                      desc: 'From design to ongoing support — one accountable team.',
                      icon: '🔗'
                    },
                    { 
                      title: 'Future-Ready Architecture', 
                      desc: 'Built to scale with your business, not hold it back.',
                      icon: '🚀'
                    }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-5">
                      <div className="w-14 h-14 bg-gradient-to-br from-coral-50 to-amber-50 rounded-2xl flex items-center justify-center text-2xl shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2 text-lg">{item.title}</h4>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -inset-6 bg-gradient-to-r from-coral-100 to-amber-100 rounded-3xl -z-10 opacity-30 blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative bg-gray-900 rounded-3xl p-16 md:p-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-coral-500 to-transparent rounded-full blur-3xl opacity-20" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-500 to-transparent rounded-full blur-3xl opacity-20" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">
                  Ready to <span className="text-coral-400">integrate</span>?
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Let's discuss how we can streamline your technology stack and transform your business operations.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <button className="bg-coral-500 hover:bg-red-500 text-white font-bold px-10 py-5 rounded-2xl transition-all flex items-center gap-3 group shadow-xl shadow-coral-500/25 hover:shadow-2xl hover:shadow-coral-500/30 text-lg">
                  Schedule a Consultation
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <span className="text-gray-500 text-sm text-center">Free consultation · No commitment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-gray-100 py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-coral-500 to-red-400 rounded-xl flex items-center justify-center shadow-lg shadow-coral-500/20">
                <span className="text-white font-bold">F</span>
              </div>
              <div>
                <span className="text-lg font-black text-gray-900">FabTech</span>
                <p className="text-xs text-gray-400 font-medium">Vendor-neutral integration</p>
              </div>
            </div>
            <div className="flex gap-8 text-sm text-gray-500 font-medium">
              <a href="#" className="hover:text-coral-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-coral-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-coral-500 transition-colors">Contact</a>
            </div>
            <p className="text-gray-400 text-sm">
              © 2026 FabTech. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;