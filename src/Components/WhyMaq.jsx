import React, { useState } from 'react';

const WhyMaq = () => {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      tab: 'Quality Checks',
      heading: 'Every Vehicle Properly Inspected',
      body: 'Before any car reaches our lot, it goes through a full inspection covering the engine, body, electronics, and documentation. We only sell what we\'d be comfortable driving ourselves.',
      points: ['Full mechanical inspection', 'Verified vehicle history', 'Genuine mileage confirmation', 'Clean, valid documentation'],
      stat: '100%',
      statLabel: 'Vehicles Inspected',
    },
    {
      tab: 'Fair Pricing',
      heading: 'Honest Prices, No Surprises',
      body: 'What you see is what you pay. No hidden charges, no last-minute add-ons. We price our vehicles fairly based on condition and market value, and we\'re always open to discussing what works for you.',
      points: ['Transparent pricing', 'Room for negotiation', 'Trade-in value offered', 'Flexible payment plans available'],
      stat: '0',
      statLabel: 'Hidden Charges',
    },
    {
      tab: 'Documentation',
      heading: 'Clean Papers, No Wahala',
      body: 'Every vehicle we sell comes with proper, verifiable documentation. We handle the paperwork process with you so you\'re not left to figure things out on your own after purchase.',
      points: ['Verified ownership documents', 'Assistance with change of ownership', 'Registration guidance', 'No fake or disputed papers'],
      stat: '0',
      statLabel: 'Paperwork Issues',
    },
    {
      tab: 'After Sales',
      heading: 'We Don\'t Disappear After You Pay',
      body: 'Buying from Maq Automart doesn\'t end at the sale. If you have questions after you\'ve driven off, or need guidance on servicing, our team remains reachable.',
      points: ['Reachable after purchase', 'Servicing recommendations', 'Guidance on spare parts', 'Support for future trade-ins'],
      stat: '10+',
      statLabel: 'Years Serving Ibadan',
    },
  ];

  const active = pillars[activeTab];

  return (
    <section className="py-28 bg-[#0c0c0c]">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400 font-semibold mb-4">Why Maq Automart</p>
          <h2 className="text-5xl md:text-6xl font-black font-display text-white">
            Built On Trust.<br />
            <span className="text-gradient">Backed By Service.</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {pillars.map((p, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === i
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
                  : 'border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {p.tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="mb-6">
              <span className="text-6xl font-black text-amber-400 font-display">{active.stat}</span>
              <p className="text-sm uppercase tracking-widest text-gray-500 mt-1">{active.statLabel}</p>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-5 leading-tight">{active.heading}</h3>
            <p className="text-gray-400 text-base leading-relaxed mb-8">{active.body}</p>
            <ul className="space-y-3">
              {active.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <button className="mt-10 btn-premium btn-primary inline-block">
              Contact Us
            </button>
          </div>

          {/* Right — Visual accent */}
          <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] p-10 min-h-[360px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent pointer-events-none"></div>
            <div className="text-center">
              <span className="text-[120px] font-black text-white/5 font-display leading-none block">
                {active.tab.charAt(0)}
              </span>
              <p className="text-white text-2xl font-display font-bold mt-4 -translate-y-14">{active.tab}</p>
              <div className="mt-2 -translate-y-10">
                {active.points.map((pt, i) => (
                  <div key={i} className="text-sm text-gray-600 py-2 border-b border-white/5 last:border-0">{pt}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMaq;