import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronRight, Mail, TrendingUp, Users, Zap } from 'lucide-react';

// --- Components ---

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tighter text-black">
            GOFIRST<span className="text-yellow-500">LIGHT</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-900">
          <a href="#how-it-works" className="hover:text-yellow-600 transition-colors">HOW IT WORKS</a>
          <a href="#offer" className="hover:text-yellow-600 transition-colors">WHAT'S INCLUDED</a>
          <a href="#calculator" className="hover:text-yellow-600 transition-colors">CALCULATOR</a>
        </div>

        <a 
          href="https://cal.com/brayden-howard-l3wpaz/15min"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-900 transition-all hover:scale-105 active:scale-95"
        >
          BOOK AUDIT
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-40 pb-24 px-6 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center">
      <div className="max-w-4xl">
        <FadeIn>
          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-medium tracking-tight leading-[1.1] text-black mb-8">
            Your Med Spa is Sitting on a <span className="text-gray-400">Goldmine.</span><br />
            Let's Reactivate It.
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.1}>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
            Done-for-you email win-back campaigns that recover $10k–$30k from your lapsed patient list in 30 days. 
            <strong className="text-black font-semibold block mt-2">Guaranteed 10 reactivations or you pay nothing.</strong>
          </p>
        </FadeIn>

        <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4">
          <a 
            href="https://cal.com/brayden-howard-l3wpaz/15min"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-900 transition-all hover:scale-105 active:scale-95"
          >
            Get Your Free Audit
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#calculator"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full text-lg font-medium text-black border border-gray-200 hover:border-gray-900 transition-all"
          >
            Calculate Lost Revenue
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "List Analysis",
      desc: "We securely audit your dead list to identify the highest-probability win-back segments."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Offer Engineering",
      desc: "We craft an irresistible, high-margin reactivation offer tailored to your specific med spa services.",
      subtext: "This isn't a newsletter blast. It's a targeted sequence built around why your specific patients went cold."
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Campaign Deployment",
      desc: "We build and launch a proven 3-part email sequence designed to bypass spam and drive action."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Patients Book",
      desc: "Watch your calendar fill up. We guarantee at least 10 reactivations or you don't pay a dime."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-16">How it works.</h2>
        </FadeIn>

        <div className="relative">
          {/* Dotted line connector for desktop */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-[2px] border-t-2 border-dashed border-gray-300 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.1} className="relative">
                <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center shadow-sm border border-gray-100 mb-6 mx-auto md:mx-0">
                  <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center text-black">
                    {step.icon}
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <div className="text-sm font-bold text-gray-400 mb-2 tracking-widest uppercase">Step 0{i + 1}</div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                  {step.subtext && (
                    <p className="text-sm text-gray-500 italic mt-3">{step.subtext}</p>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const OfferStack = () => {
  const option1Features = [
    "Comprehensive Lapsed Patient Audit",
    "Custom Win-Back Strategy & Offer Creation",
    "High-Converting 3-Part Email Sequence",
    "Deliverability Optimization & Inbox Placement",
    "Campaign Management & Performance Tracking",
    "Dedicated Account Manager"
  ];

  const option2Features = [
    "Twice-weekly nurture emails sent to your full patient list",
    "Monthly performance report",
    "Fully managed — you do nothing"
  ];

  const option3Features = [
    "Twice-weekly emails, fully written and sent for you",
    "Deliverability Optimization & Inbox Placement",
    "Monthly performance report"
  ];

  return (
    <section id="offer" className="py-24 px-6 max-w-7xl mx-auto">
      <FadeIn className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">Choose your growth system.</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          We handle the entire process end-to-end. You just focus on treating the patients when they walk through your door.
        </p>
      </FadeIn>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Option 1 */}
        <FadeIn delay={0.1} className="bg-white border border-gray-200 p-8 rounded-3xl relative flex flex-col h-full">
          <h3 className="text-2xl font-medium mb-2">The Win-Back Campaign</h3>
          <div className="text-4xl font-bold tracking-tight mb-6">$3,000 <span className="text-lg font-normal text-gray-500">one-time</span></div>
          <p className="text-gray-600 mb-8 h-12">No retainer. Just a pure reactivation sprint.</p>
          
          <div className="space-y-4 mb-8">
            {option1Features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <span className="text-gray-800 text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto">
            <div className="bg-gray-50 rounded-2xl p-4 mb-8">
              <h4 className="font-semibold text-black mb-1 flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-yellow-500" />
                Ironclad Guarantee
              </h4>
              <p className="text-xs text-gray-600">10 patient reactivations in 30 days or we refund your $3,000 immediately.</p>
            </div>

            <a href="https://cal.com/brayden-howard-l3wpaz/15min" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-black text-white px-6 py-4 rounded-full font-semibold hover:bg-gray-900 transition-colors mb-4">
              Start The Campaign
            </a>
            <p className="text-center text-xs text-gray-500 font-medium">3 campaign spots open this month.</p>
          </div>
        </FadeIn>

        {/* Option 2 */}
        <FadeIn delay={0.2} className="bg-black text-white p-8 rounded-3xl relative flex flex-col h-full transform lg:-translate-y-4 shadow-2xl border border-gray-800">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-500 text-black px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase">Most Popular</div>
          
          <h3 className="text-2xl font-medium mb-2 relative z-10">Win-Back + Stay Warm</h3>
          <div className="text-4xl font-bold tracking-tight mb-6 relative z-10">$1,500 <span className="text-lg font-normal text-gray-400">+ $750/mo</span></div>
          <p className="text-gray-400 mb-8 h-12 relative z-10">The complete reactivation and retention engine.</p>
          
          <div className="space-y-4 mb-8 relative z-10">
            <div className="font-medium text-yellow-400 mb-2 text-sm">Everything in Option 1, plus:</div>
            {option2Features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto relative z-10">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 mb-8 backdrop-blur-sm">
              <h4 className="font-semibold text-yellow-400 mb-1 flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4" />
                Ironclad Guarantee
              </h4>
              <p className="text-xs text-gray-300">10 patient reactivations in 30 days or we refund your $1,500 immediately.</p>
            </div>

            <a href="https://cal.com/brayden-howard-l3wpaz/15min" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-white text-black px-6 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors mb-4">
              Get The Full System
            </a>
            <p className="text-center text-xs text-gray-400 font-medium">3 campaign spots open this month.</p>
          </div>
        </FadeIn>

        {/* Option 3 */}
        <FadeIn delay={0.3} className="bg-white border border-gray-200 p-8 rounded-3xl relative flex flex-col h-full">
          <h3 className="text-2xl font-medium mb-2">Stay Warm Newsletter</h3>
          <div className="text-4xl font-bold tracking-tight mb-6">$1,500 <span className="text-lg font-normal text-gray-500">/month</span></div>
          <p className="text-gray-600 mb-8 h-12">For med spas who only want ongoing nurture emails.</p>
          
          <div className="space-y-4 mb-8">
            {option3Features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <span className="text-gray-800 text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto">
            <a href="https://cal.com/brayden-howard-l3wpaz/15min" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-black text-white px-6 py-4 rounded-full font-semibold hover:bg-gray-900 transition-colors mb-4">
              Start The Newsletter
            </a>
            <p className="text-center text-xs text-gray-500 font-medium">3 campaign spots open this month.</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const TrustStats = () => {
  return (
    <section className="py-24 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 text-center mb-12">
          <FadeIn delay={0.1}>
            <div className="text-2xl md:text-3xl font-medium tracking-tight text-black leading-tight">
              "Reactivation emails outperform cold outreach by 10x"
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-2xl md:text-3xl font-medium tracking-tight text-black leading-tight">
              "The average lapsed customer list is 40% recoverable"
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="text-2xl md:text-3xl font-medium tracking-tight text-black leading-tight">
              "Acquiring a new patient costs 5x more than reactivating an old one"
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.4}>
          <p className="text-center text-sm text-gray-500">
            Source: Industry benchmarks across 500+ win-back campaigns
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

const Calculator = () => {
  const [listSize, setListSize] = useState<number>(1500);
  const [avgSpend, setAvgSpend] = useState<number>(450);

  // Conservative 2% reactivation rate
  const conservativeReactivations = Math.floor(listSize * 0.02);
  const recoveredRevenue = conservativeReactivations * avgSpend;
  const totalLostValue = listSize * avgSpend;

  return (
    <section id="calculator" className="py-24 px-6 max-w-4xl mx-auto">
      <FadeIn>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">Calculate your lost revenue.</h2>
          <p className="text-xl text-gray-600">See exactly how much money is sitting dormant in your patient database right now.</p>
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-4">
                  How many lapsed patients are on your list?
                  <span className="block text-gray-500 font-normal mt-1">(Haven't visited in 6+ months)</span>
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="100" 
                    max="5000" 
                    step="100"
                    value={listSize}
                    onChange={(e) => setListSize(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <span className="font-mono font-medium text-lg w-20 text-right">{listSize.toLocaleString()}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-4">
                  Average spend per patient visit?
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="100" 
                    max="2000" 
                    step="50"
                    value={avgSpend}
                    onChange={(e) => setAvgSpend(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <span className="font-mono font-medium text-lg w-20 text-right">${avgSpend.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Outputs */}
            <div className="bg-gray-50 rounded-2xl p-8 flex flex-col justify-center">
              <div className="mb-8">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Total Dormant Value</div>
                <div className="text-3xl font-bold text-gray-400">${totalLostValue.toLocaleString()}</div>
              </div>
              
              <div>
                <div className="text-sm font-semibold text-black uppercase tracking-wider mb-2">Expected 30-Day Recovery</div>
                <div className="text-5xl font-bold text-black tracking-tight mb-2">
                  ${recoveredRevenue.toLocaleString()}
                </div>
                <div className="text-sm text-gray-500">
                  Based on a conservative 2% reactivation rate ({conservativeReactivations} patients).
                </div>
              </div>
            </div>

          </div>
        </div>
      </FadeIn>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section id="book" className="py-32 px-6 bg-black text-white text-center">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-5xl md:text-6xl font-medium tracking-tight mb-8">Ready to turn dead leads into revenue?</h2>
          <p className="text-xl text-gray-400 mb-12">
            Book a free 15-minute audit call. We'll look at your list size, average order value, and tell you exactly how much we can recover. 
            No pressure, just math.
          </p>
          <a 
            href="https://cal.com/brayden-howard-l3wpaz/15min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-black px-10 py-5 rounded-full text-xl font-semibold hover:bg-gray-100 transition-all hover:scale-105 active:scale-95"
          >
            Book Your Free Audit
          </a>
          <p className="mt-6 text-gray-500 text-sm">Remember: 10 reactivations guaranteed, or you pay nothing.</p>
        </FadeIn>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-gray-100 text-center text-gray-500 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="font-bold text-black tracking-tighter">
            GOFIRST<span className="text-yellow-500">LIGHT</span>
          </span>
          {" "}© {new Date().getFullYear()}. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-yellow-200 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <OfferStack />
        <TrustStats />
        <Calculator />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
