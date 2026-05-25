import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

const LandingPage = () => {
  useReveal();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [mealsCount, setMealsCount] = useState(0);
  const [donorsCount, setDonorsCount] = useState(0);
  const [ngosCount, setNgosCount] = useState(0);
  const [verifCount, setVerifCount] = useState(0);

  // Impact counters
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const incrementTime = 30;
          const steps = duration / incrementTime;

          const animateValue = (target, setter) => {
            let currentStep = 0;
            const stepValue = target / steps;
            const timer = setInterval(() => {
              currentStep++;
              setter(Math.floor(currentStep * stepValue));
              if (currentStep >= steps) {
                setter(target);
                clearInterval(timer);
              }
            }, incrementTime);
          };

          animateValue(1240, setMealsCount);
          animateValue(38, setDonorsCount);
          animateValue(22, setNgosCount);
          animateValue(94, setVerifCount);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    const element = document.getElementById('impact');
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-surface min-h-screen font-sans no-scrollbar">
      {/* SECTION 0: STICKY HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md transition-all duration-300 animate-fade-slide-up ${
          scrolled ? 'border-b border-gray-200 shadow-sm py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-md">
                  <span className="text-white text-sm">🍃</span>
               </div>
               <span className="text-xl font-bold">
                  <span style={{ color: '#2d6a2d' }}>Trust</span>
                  <span style={{ color: '#e07b2a' }}>Serve</span>
               </span>
            </div>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#how" className="nav-link font-medium">How it Works</a>
            <a href="#features" className="nav-link font-medium">Features</a>
            <a href="#impact" className="nav-link font-medium">Impact</a>
            <a href="#trust" className="nav-link font-medium">Trust</a>
          </nav>
          <div className="flex gap-4 items-center">
            <button onClick={() => navigate('/login')} className="border-2 border-primary text-primary rounded-full px-5 py-2 font-semibold hover:bg-primary hover:text-white transition-all text-sm hidden sm:block">
              Login
            </button>
            <button onClick={() => navigate('/login')} className="btn-primary rounded-full px-5 py-2 text-sm shadow-md hover:shadow-lg">
              Get Started &rarr;
            </button>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 pb-16 bg-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-60 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #d1e8d1 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        ></div>
        
        <div className="relative z-10 animate-fade-slide-up mt-8 md:mt-0">
          <div className="inline-block border border-green-200 rounded-full text-sm text-green-700 bg-[var(--primary-glow)] px-4 py-1.5 mb-8 animate-pill-pop font-semibold shadow-sm">
            🌱 Civic Tech for a Hunger-Free City
          </div>
          
          <h1 className="hero-heading text-[2.8rem] md:text-[5rem] font-[800] leading-[1.1] mb-6 tracking-tight">
            <span className="animate-word-reveal" style={{ animationDelay: '0s', color: '#2d6a2d' }}>Share Food.</span>{' '}
            <span className="animate-word-reveal" style={{ animationDelay: '0.15s', color: '#e07b2a' }}>Build Trust.</span><br className="hidden md:block"/>{' '}
            <span className="animate-word-reveal" style={{ animationDelay: '0.3s', color: '#0f1a0f' }}>Serve Better.</span>
          </h1>
          
          <p className="text-[1.15rem] text-secondary max-w-xl mx-auto mt-6 reveal reveal-delay-2 font-medium">
            A verified food redistribution platform connecting restaurants, hotels, and NGOs — with trust at every step.
          </p>

          <div className="mt-10 flex gap-4 justify-center flex-wrap reveal reveal-delay-3">
            <button onClick={() => navigate('/login')} className="btn-primary rounded-full px-8 py-3.5 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              🍽️ I'm a Donor
            </button>
            <button onClick={() => navigate('/login')} className="border-2 border-primary text-primary bg-white font-semibold rounded-full px-8 py-3.5 text-lg hover:bg-green-50 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
              🤝 I'm a Receiver
            </button>
          </div>

          <div className="mt-12 flex gap-3 flex-wrap justify-center reveal reveal-delay-4">
            {['🍽️ 1,240+ Meals Saved', '🤝 38 Active Donors', '🏢 22 NGOs Served'].map((stat, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-full px-5 py-2.5 shadow-sm font-semibold text-sm text-gray-700 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default">
                {stat}
              </div>
            ))}
          </div>
        </div>

        {/* Floating hero visual */}
        <div className="relative z-10 mt-20 max-w-2xl mx-auto w-full reveal reveal-delay-4">
          <div className="bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-[var(--border)] animate-float p-4 md:p-6 text-left">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="ml-3 text-sm font-bold text-gray-400 uppercase tracking-wider">TrustServe Dashboard</span>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/3 bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-green-600 flex items-center justify-center text-white font-bold text-lg shadow-md">SG</div>
                  <div>
                    <div className="font-bold text-xs text-gray-500 uppercase tracking-wide">Trust Score</div>
                    <div className="text-primary font-black text-lg">4.8 ⭐</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-xs">📈</div><div className="h-2 bg-gray-200 rounded-full w-full"></div></div>
                  <div className="flex items-center gap-3"><div className="w-5 h-5 rounded bg-green-100 flex items-center justify-center text-xs">🍲</div><div className="h-2 bg-gray-200 rounded-full w-5/6"></div></div>
                  <div className="flex items-center gap-3"><div className="w-5 h-5 rounded bg-orange-100 flex items-center justify-center text-xs">⭐</div><div className="h-2 bg-gray-200 rounded-full w-4/6"></div></div>
                </div>
              </div>
              
              <div className="w-full md:w-2/3 space-y-4">
                <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm flex justify-between items-center hover:border-primary transition-colors">
                  <div>
                    <div className="font-bold text-gray-800">50 Meals - Rice & Curry</div>
                    <div className="text-xs font-medium text-gray-500 mt-1 flex items-center gap-1"><span>🏢</span> Spice Garden • 2.5 km</div>
                  </div>
                  <div className="urgency-critical text-[11px] px-2.5 py-1">Critical</div>
                </div>
                <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm flex justify-between items-center opacity-60">
                  <div>
                    <div className="font-bold text-gray-800">120 Breads</div>
                    <div className="text-xs font-medium text-gray-500 mt-1 flex items-center gap-1"><span>🏢</span> City Bakery • 4.1 km</div>
                  </div>
                  <div className="urgency-safe text-[11px] px-2.5 py-1">Safe</div>
                </div>
              </div>
            </div>
          </div>
          {/* Subtle gradient shadow below card */}
          <div className="absolute -bottom-10 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none blur-md"></div>
        </div>
      </section>

      {/* SECTION 2: STATS MARQUEE STRIP */}
      <section className="w-full bg-[var(--primary)] py-5 overflow-hidden relative shadow-inner">
        <style>{`
          @keyframes marquee { 
            from { transform: translateX(0) } 
            to { transform: translateX(-50%) } 
          }
          .animate-marquee {
            animation: marquee 35s linear infinite;
            display: inline-flex;
            white-space: nowrap;
          }
        `}</style>
        <div className="animate-marquee text-white/90 font-semibold text-sm flex items-center gap-10">
          {[...Array(3)].map((_, i) => (
            <React.Fragment key={i}>
              <span>1,240 Meals Redistributed</span> <span className="text-white/30">✦</span> 
              <span>38 Donor Organizations</span> <span className="text-white/30">✦</span> 
              <span>22 NGOs & Shelters</span> <span className="text-white/30">✦</span> 
              <span>94% Verification Rate</span> <span className="text-white/30">✦</span> 
              <span>4.7 Average Trust Score</span> <span className="text-white/30">✦</span> 
              <span>Zero Food Wasted Today</span> <span className="text-white/30">✦</span>
              <span>4 Cities Covered</span> <span className="text-white/30">✦</span> 
              <span>100% Verified Transactions</span> <span className="text-white/30">✦</span>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section id="how" className="py-32 px-6 max-w-6xl mx-auto">
        <div className="text-center reveal">
          <p className="section-label">HOW IT WORKS</p>
          <h2 className="hero-heading text-[2.8rem] md:text-[3.5rem] font-bold leading-[1.15]">
            From Surplus to Served <br />
            <span className="text-primary italic">in Three Simple Steps</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto mt-6 text-lg">
            We've streamlined the donation process so food reaches those who need it fastest, with full transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24 relative">
          {/* Arrow line (desktop) */}
          <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent -z-10"></div>
          
          {[
            { num: '1', icon: '🍽️', title: 'Post Surplus Food', desc: 'Restaurants and hotels list available food with quantity, expiry time, and pickup details in seconds.' },
            { num: '2', icon: '🤝', title: 'NGOs Accept & Collect', desc: 'Verified receivers browse nearby donations, accept in one tap, and coordinate pickup seamlessly.' },
            { num: '3', icon: '✅', title: 'Verify & Build Trust', desc: 'QR-based handoff verification ensures accountability. Reviews and ratings build a trusted ecosystem.' }
          ].map((step, idx) => (
            <div key={idx} className={`relative text-center reveal reveal-delay-${idx + 1}`}>
              <div className="absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10rem] font-[900] text-gray-50 opacity-80 -z-10 leading-none select-none">
                {step.num}
              </div>
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#3d8b3d] to-[#2d6a2d] shadow-xl mx-auto flex items-center justify-center text-[2.2rem] text-white animate-float" style={{ animationDelay: `${idx * 0.5}s` }}>
                  {step.icon}
                </div>
                <h3 className="font-bold text-xl mt-8 text-gray-900">{step.title}</h3>
                <p className="text-muted text-[0.95rem] mt-3 max-w-[260px] mx-auto leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: FEATURES */}
      <section id="features" className="py-32 bg-[var(--surface-2)] px-6 border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center md:text-left">
            <p className="section-label">FEATURES</p>
            <h2 className="hero-heading text-[2.8rem] md:text-[3.5rem] leading-[1.1]">
              Built for Trust,<br />
              <span className="text-primary font-bold italic">Designed for Impact.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
            {[
              { icon: '🔍', title: 'Smart Urgency Detection', desc: 'Auto-tags donations as Critical/Moderate/Safe based on expiry — so the right food moves first.' },
              { icon: '📱', title: 'QR-Based Verification', desc: 'Every handoff is verified with a unique QR code. No disputes. Full accountability. Zero fraud.' },
              { icon: '⭐', title: 'Multi-Criteria Trust Scores', desc: 'Donors and receivers are rated on food quality, hygiene, packaging, and timeliness — not just stars.' },
              { icon: '🗺️', title: 'Location-Aware Matching', desc: 'NGOs see only nearby donations. Proximity-based sorting means faster pickups and less waste.' },
              { icon: '🛡️', title: 'Admin Oversight Panel', desc: 'Full platform visibility — complaints, verifications, user management, and real-time analytics.' },
              { icon: '📊', title: 'Impact Analytics', desc: 'Track meals saved, trust score trends, and donation patterns — with beautiful visual reports.' }
            ].map((feat, idx) => (
              <div key={idx} className={`card p-8 hover:-translate-y-2 transition-transform duration-300 reveal reveal-delay-${(idx % 3) + 1}`}>
                <div className="w-14 h-14 rounded-2xl bg-[var(--primary-glow)] flex items-center justify-center text-3xl mb-6 shadow-sm border border-green-100">
                  {feat.icon}
                </div>
                <h3 className="font-bold text-[1.15rem] text-gray-900">{feat.title}</h3>
                <p className="text-muted text-[0.95rem] mt-3 leading-relaxed">{feat.desc}</p>
                <a href="#trust" className="text-primary text-sm font-semibold hover:underline mt-6 inline-block group">
                  Learn more <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: TRUST SECTION */}
      <section id="trust" className="py-32 px-6 max-w-6xl mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 reveal w-full">
            <p className="section-label">TRUST SYSTEM</p>
            <h2 className="hero-heading text-[2.5rem] md:text-[3rem] font-bold leading-[1.1] mb-6">
              Every Meal Verified.<br />
              <span className="text-gray-600 italic font-normal">Every Actor Accountable.</span>
            </h2>
            <p className="text-muted max-w-lg mb-10 text-lg leading-relaxed">
              TrustServe's multi-layered verification system ensures food safety and donor accountability at every step of the redistribution chain.
            </p>
            
            <div className="flex flex-col gap-6">
              {[
                { title: 'Identity Verification', desc: 'All donors verified with FSSAI + org docs' },
                { title: 'QR Handoff Proof', desc: 'Every transaction has cryptographic QR proof' },
                { title: 'Multi-Criteria Reviews', desc: '5-dimension rating after every exchange' },
                { title: 'Complaint Resolution', desc: 'Admin-reviewed within 24 hours' }
              ].map((pt, i) => (
                <div key={i} className="flex gap-4 items-start bg-white p-4 rounded-xl border border-gray-50 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5 font-bold shadow-inner">✓</div>
                  <div>
                    <div className="font-bold text-gray-900">{pt.title}</div>
                    <div className="text-muted text-sm mt-1">{pt.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 flex justify-center w-full reveal reveal-delay-2 perspective-1000">
            <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm border border-gray-100 animate-float rotate-y-[-5deg] hover:rotate-y-0 transition-transform duration-500" style={{ animationDuration: '4s' }}>
              <div className="section-label mb-3">Trust Score Profile</div>
              <div className="flex items-baseline gap-3 mb-3">
                <div className="text-6xl font-black text-primary drop-shadow-sm">4.8</div>
                <div className="text-gray-400 font-bold text-xl">/ 5.0</div>
              </div>
              <div className="flex gap-1.5 text-primary text-xl mb-6">
                {'⭐⭐⭐⭐⭐'.split('').map((s,i) => <span key={i} className="drop-shadow-sm">{s}</span>)}
              </div>
              <hr className="divider my-6" />
              <div className="space-y-4">
                {[
                  { label: 'Food Quality', score: 4.8, pct: '96%' },
                  { label: 'Hygiene', score: 4.6, pct: '92%' },
                  { label: 'Packaging', score: 4.9, pct: '98%' },
                  { label: 'Quantity', score: 4.7, pct: '94%' },
                  { label: 'Timeliness', score: 4.8, pct: '96%' }
                ].map((crit, i) => (
                  <div key={i} className="text-sm flex flex-col gap-1.5">
                    <div className="flex justify-between items-end">
                      <span className="font-semibold text-gray-600 uppercase tracking-wider text-[10px]">{crit.label}</span>
                      <span className="font-black text-gray-900">{crit.score}</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden shadow-inner">
                      <div className="bg-gradient-to-r from-primary to-[#4da04d] h-full rounded-full" style={{ width: crit.pct }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-green-50 border border-green-200 text-green-700 font-bold w-full text-center py-3 rounded-xl shadow-sm flex items-center justify-center gap-2">
                <span className="text-lg">✅</span> Verified Donor
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TESTIMONIALS */}
      <section className="py-32 bg-[var(--surface-2)] px-6 border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center md:text-left">
            <p className="section-label">TESTIMONIALS</p>
            <h2 className="hero-heading text-[2.5rem] md:text-[3rem] font-bold leading-tight">
              Voices from the <br className="hidden md:block" />
              <span className="text-primary italic">TrustServe Community</span>
            </h2>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 mt-16 space-y-8">
            {[
              { quote: "TrustServe has transformed how we redistribute our daily surplus. The QR verification gives us confidence every single time.", author: "Ravi Kumar", role: "Manager, Spice Garden", type: "Donor" },
              { quote: "We used to struggle finding reliable food sources. Now Hope Foundation receives verified, fresh donations daily. Life-changing.", author: "Priya Sharma", role: "Director, Hope Foundation", type: "Receiver" },
              { quote: "The trust score system is brilliant. It holds everyone accountable and the food quality has been consistently excellent.", author: "Mohammed Arif", role: "Sunrise Shelter", type: "Receiver" },
              { quote: "Simple, fast, and trustworthy. We post a donation in under 2 minutes. The urgency tagging ensures critical food moves first.", author: "Ananya Iyer", role: "Hotel Meridian", type: "Donor" },
              { quote: "The analytics dashboard helps us report our social impact to stakeholders. Meals saved, scores, trends — all in one place.", author: "Suresh Nair", role: "Green Valley Hotel", type: "Donor" },
              { quote: "From complaint to resolution in 18 hours. The admin team is responsive and the platform keeps improving every week.", author: "Fatima Begum", role: "City Care NGO", type: "Receiver" }
            ].map((test, idx) => (
              <div key={idx} className={`bg-white rounded-2xl border border-gray-100 p-8 shadow-sm break-inside-avoid hover:shadow-md transition-shadow reveal reveal-delay-${(idx % 3) + 1}`}>
                <div className="text-orange-400 text-sm mb-4 tracking-widest">★★★★★</div>
                <p className="text-secondary text-[0.95rem] italic leading-relaxed">"{test.quote}"</p>
                <hr className="divider my-6" />
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300 flex items-center justify-center font-black text-gray-700 text-sm">
                      {test.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-[0.95rem] text-gray-900 leading-tight">{test.author}</div>
                      <div className="text-gray-500 font-medium text-[0.8rem] leading-tight mt-1">{test.role}</div>
                    </div>
                  </div>
                  <div className={test.type === 'Donor' ? 'badge-green' : 'badge-orange'}>
                    {test.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: IMPACT COUNTER SECTION */}
      <section id="impact" className="py-24 bg-gradient-to-br from-[var(--primary)] to-[#1e4a1e] px-6 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-6xl mx-auto reveal relative z-10">
          <h2 className="hero-heading text-[2.5rem] md:text-[3rem] font-bold">Our Impact, In Numbers</h2>
          <p className="text-white/70 mt-3 text-lg font-medium">Measurable change across the community.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { val: mealsCount, suffix: '+', label: 'Meals Redistributed', icon: '🍽️' },
              { val: donorsCount, suffix: '', label: 'Active Donor Orgs', icon: '🏢' },
              { val: ngosCount, suffix: '', label: 'NGOs & Shelters', icon: '🤝' },
              { val: verifCount, suffix: '%', label: 'Verification Rate', icon: '✅' }
            ].map((stat, idx) => (
              <div key={idx} className={`reveal reveal-delay-${idx + 1}`}>
                <div className="text-[3.5rem] md:text-[4.5rem] font-[900] leading-none drop-shadow-md">{stat.val}{stat.suffix}</div>
                <div className="text-white/80 font-semibold mt-4 tracking-wide uppercase text-sm">{stat.label}</div>
                <div className="text-3xl opacity-50 mt-3">{stat.icon}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CTA SECTION */}
      <section className="py-32 px-6 text-center max-w-3xl mx-auto reveal">
        <h2 className="hero-heading text-[3rem] md:text-[4rem] font-bold leading-[1.1]">
          Ready to Make a <br />
          <span className="text-primary italic">Difference?</span>
        </h2>
        <p className="text-muted max-w-xl mx-auto mt-6 text-[1.1rem] leading-relaxed">
          Join our growing network of verified food redistributors. Together, we can build a more sustainable and hunger-free city.
        </p>
        <div className="mt-10 flex gap-4 justify-center flex-wrap">
          <button onClick={() => navigate('/login')} className="btn-primary rounded-full px-12 py-4.5 text-lg shadow-[0_8px_20px_rgba(45,106,45,0.3)] hover:shadow-[0_12px_24px_rgba(45,106,45,0.4)] hover:-translate-y-1 transition-all">
            🍽️ Join as Donor
          </button>
          <button onClick={() => navigate('/login')} className="border-2 border-primary text-primary bg-white font-bold rounded-full px-12 py-4.5 text-lg hover:bg-green-50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
            🤝 Join as Receiver
          </button>
        </div>
        <p className="text-muted font-medium text-sm mt-8">
          Already have an account?{' '}
          <button onClick={() => navigate('/login')} className="text-primary font-bold hover:underline">Login &rarr;</button>
        </p>
      </section>

      {/* SECTION 9: FOOTER */}
      <footer className="bg-[#0f1a0f] text-white py-20 px-6 border-t border-[#1a2f1a]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                    <span className="text-white text-lg">🍃</span>
                 </div>
                 <span className="text-2xl font-bold tracking-tight">
                    <span className="text-white">Trust</span><span className="text-orange-400">Serve</span>
                 </span>
              </div>
              <p className="text-white/60 text-[0.95rem] max-w-xs leading-relaxed font-medium">
                Share Food. Build Trust. Serve Better.
              </p>
              <div className="flex gap-4 mt-8">
                {['𝕏', 'in', '📸'].map((icon, i) => (
                  <button key={i} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors text-lg font-bold">
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-white/90">Platform</h4>
              <div className="space-y-4">
                {['How it Works', 'Features', 'Trust System', 'Analytics', 'Admin Panel'].map(l => (
                  <a key={l} href="#" className="block text-[0.95rem] font-medium text-white/60 hover:text-white transition-colors">{l}</a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-white/90">Organizations</h4>
              <div className="space-y-4">
                {['Register as Donor', 'Register as Receiver', 'Verification Process', 'Partnership Inquiries'].map(l => (
                  <a key={l} href="#" className="block text-[0.95rem] font-medium text-white/60 hover:text-white transition-colors">{l}</a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-white/90">Support</h4>
              <div className="space-y-4">
                {['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact Us'].map(l => (
                  <a key={l} href="#" className="block text-[0.95rem] font-medium text-white/60 hover:text-white transition-colors">{l}</a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[0.9rem] text-white/40 font-medium">
            <p>&copy; 2026 TrustServe. Built for a hunger-free city.</p>
            <p>Made with 💚 in Mysuru, Karnataka</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
