// Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* NAV / BRAND (optional small top area) */}
      <header className="w-full max-w-6xl mx-auto px-4 pt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">
            DB
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Elevate Your Brand With Us
          </div>
        </div>

        <button className="hidden sm:inline-flex items-center gap-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-full px-4 py-2 hover:bg-white/70">
          Contact
        </button>
      </header>

      {/* MAIN HERO */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pb-12 pt-6 grid gap-10 lg:grid-cols-2 items-center">
        {/* LEFT: TEXT CONTENT */}
        <div className="space-y-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-emerald-600">
            Digital Marketing Studio
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 leading-tight">
            Empowering Your
            <span className="block">Success with</span>
            <span className="block text-emerald-600">
              Digital Expertise
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-500 max-w-xl">
            Unlock the full power of your brand with performance-driven
            marketing, smart strategy, and creative storytelling that actually
            converts.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 transition">
              Register Now
            </button>

            <button className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium border border-slate-200 text-slate-800 bg-white hover:bg-slate-50 transition">
              View All Services
            </button>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <div className="h-10 w-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-xs font-semibold text-emerald-700">
              24/7
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Dedicated marketing specialists and project managers for your
              brand.
            </p>
          </div>
        </div>

        {/* RIGHT: IMAGE COLLAGE */}
        <div className="relative">
          {/* Big rounded card */}
          <div className="relative mx-auto max-w-md aspect-[4/5] rounded-[2.5rem] bg-slate-900 overflow-hidden shadow-2xl">
            {/* Collage grid */}
            <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full p-4">
              <div className="rounded-2xl overflow-hidden bg-slate-700">
                <img
                  src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Team discussion"
                  className="h-full w-full object-cover grayscale"
                />
              </div>
              <div className="rounded-2xl overflow-hidden bg-slate-700">
                <img
                  src="https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Strategy meeting"
                  className="h-full w-full object-cover grayscale"
                />
              </div>
              <div className="rounded-2xl overflow-hidden bg-slate-700">
                <img
                  src="https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Creative team"
                  className="h-full w-full object-cover grayscale"
                />
              </div>
              <div className="rounded-2xl overflow-hidden bg-slate-700">
                <img
                  src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Marketing experts"
                  className="h-full w-full object-cover grayscale"
                />
              </div>
            </div>

            {/* Circular badge */}
            <div className="absolute -left-4 bottom-10">
              <div className="h-20 w-20 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-semibold shadow-xl">
                98% <br /> Client Sat.
              </div>
            </div>

            {/* Arrow / highlight */}
            <div className="absolute -right-6 top-16 rotate-6">
              <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-semibold text-emerald-700 shadow-lg">
                Growth ↑ 120%
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* BOTTOM SERVICE STRIP */}
      <section className="w-full bg-emerald-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
          <ServicePill title="Content Marketing" />
          <ServicePill title="Social Media Marketing" />
          <ServicePill title="Search Engine Marketing" />
          <ServicePill title="Brand Strategy & Design" />
        </div>
      </section>
    </div>
  );
};

const ServicePill = ({ title }) => (
  <div className="flex items-center gap-2 bg-emerald-800/60 rounded-full px-3 py-2 border border-emerald-500/40">
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px]">
      ✺
    </span>
    <span className="font-medium whitespace-nowrap">{title}</span>
  </div>
);

export default Hero;
