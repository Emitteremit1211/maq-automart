import React from 'react';
import { useScrollAnimation } from './useScrollAnimation';
import showroomVid from '../assets/vid4.mp4';

const ShowroomVideo = () => {
  const [labelRef, labelVisible] = useScrollAnimation();
  const [headingRef, headingVisible] = useScrollAnimation();
  const [textRef, textVisible] = useScrollAnimation();
  const [buttonsRef, buttonsVisible] = useScrollAnimation();

  return (
    <section className="relative w-full h-[85vh] overflow-hidden flex items-center justify-center bg-black">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src={showroomVid} type="video/mp4" />
      </video>

      {/* Multi-layer overlay for cinematic feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/30 to-black/40"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/60 via-transparent to-[#080808]/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Label */}
        <p
          ref={labelRef}
          className={`text-xs uppercase tracking-[0.3em] text-amber-400 font-semibold mb-5 transition-all duration-700 ${
            labelVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Visit Our Showroom
        </p>

        {/* Headline */}
        <h2
          ref={headingRef}
          className={`text-5xl md:text-7xl font-black font-display text-white mb-6 leading-none transition-all duration-700 delay-150 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Come See Your<br />
          <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
            Next Car.
          </span>
        </h2>

        {/* Subtext */}
        <p
          ref={textRef}
          className={`text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed transition-all duration-700 delay-300 ${
            textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Visit us in Ibadan to see our full range of quality vehicles in person, take a test drive, and speak with our team.
        </p>

        {/* Buttons */}
        <div
          ref={buttonsRef}
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-500 ${
            buttonsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <button className="btn-premium btn-primary">
            Book a Visit
          </button>
          <button className="btn-premium btn-secondary">
            View Inventory →
          </button>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none"></div>
    </section>
  );
};

export default ShowroomVideo;