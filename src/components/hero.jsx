import { Link } from "react-router-dom";
import SakouBg from "../assets/fish-animation.mp4";
import SakouLogo from "../assets/sakou-logo.png";
import Button from "./ui/button";
import ScrollReveal from "./ui/ScrollReveal";
import { OceanWave, MarineLineAccent } from "./ui/OceanWave";

const Hero = () => {
  const handleScrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <section className="relative flex min-h-[620px] w-full flex-col items-center justify-center overflow-hidden pb-16 pt-20 lg:min-h-[700px] lg:pt-28">

      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-center filter brightness-[0.85] contrast-[1.05]"
      >
        <source src={SakouBg} type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>

      {/* Atmospheric oceanic gradients for depth & readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D2137]/80 via-[#0D223F]/60 to-[#0D2137]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0D2137_90%)] pointer-events-none opacity-60" />

      {/* Floating subtle ambient marine particles/accent */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-[#00BFA5]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-1/3 h-80 w-80 rounded-full bg-[#1FC7B5]/10 blur-3xl" />

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center px-4 text-center">

        {/* Premium badge */}
        <ScrollReveal delay={100} yOffset={16}>
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-[#0d2137]/85 px-6 py-2 text-white shadow-xl shadow-black/20 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00BFA5] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00BFA5]" />
            </span>
            <span className="font-cairo-bold text-xs font-bold uppercase tracking-[0.16em] text-white/95">
              Premium International Seafood
            </span>
          </div>
        </ScrollReveal>

        {/* Main content card */}
        <ScrollReveal delay={250} yOffset={24}>
          <div className="relative mx-auto flex w-full max-w-[920px] flex-col items-center gap-6 rounded-3xl border border-white/30 bg-white/95 p-8 shadow-2xl shadow-black/30 backdrop-blur-md sm:flex-row sm:gap-10 sm:p-10 text-left">
            
            {/* Logo */}
            <div className="shrink-0 transition-transform duration-300 hover:scale-105">
              <img
                src={SakouLogo}
                alt="Sakou Food Logo"
                className="h-auto w-[130px] sm:w-[150px] object-contain drop-shadow-md"
              />
            </div>

            {/* Editorial Text */}
            <div className="flex flex-col justify-center gap-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <span className="font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#00BFA5]">
                  High Grade Canned Seafood
                </span>
                <MarineLineAccent className="hidden sm:block" color="#00BFA5" />
              </div>

              <h1 className="font-cairo-bold text-2xl font-bold leading-tight text-[#0D223F] sm:text-3xl md:text-4xl">
                FROM THE DEPTH OF THE SEAS
              </h1>

              <h2 className="font-cairo-bold text-lg font-bold text-[#0E6B67] sm:text-xl">
                STRAIGHT TO YOUR PLATES
              </h2>

              <p className="mt-1 text-sm leading-relaxed text-[#445869] sm:text-base">
                Supplying global markets with sustainably sourced, certified tuna and sardine products crafted to the most exacting international export standards.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* CTA Buttons */}
        <ScrollReveal delay={400} yOffset={20}>
          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-6">
            <Button
              variant="secondary"
              onClick={handleScrollToContact}
              className="border-white/80 bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#0D223F]"
            >
              Contact Us
            </Button>

            <Link
              to="/Products"
              className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#00BFA5] px-8 py-3.5 font-cairo-bold text-base font-bold text-[#0D223F] shadow-lg shadow-[#00BFA5]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#0D223F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00BFA5]"
            >
              Browse Our Products
            </Link>
          </div>
        </ScrollReveal>

      </div>

      {/* Subtle Bottom Ocean Wave transitioning into the next section */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <OceanWave fill="#FFFFFF" height="h-10 sm:h-14 lg:h-16" />
      </div>

    </section>
  );
};

export default Hero;
