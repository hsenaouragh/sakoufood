import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import SakouBg from "../assets/fish-animation.mp4";
import SakouLogo from "../assets/sakou-logo.png";
import HelmImg from "../assets/helm.png";
import Button from "./ui/button";
import { OceanWave, MarineLineAccent } from "./ui/OceanWave";
import HeroWaves from "./ui/HeroWaves";
import usePageAnimations from "../hooks/usePageAnimations";

/* Width of the logo disc as a % of the helm image. Measured from the helm
   artwork: the rim's inner opening plus a few px so the disc tucks under it. */
const HELM_DISC = 52.3;

const HEADING_WORDS = ["FROM", "THE", "DEPTH", "OF", "THE", "SEAS"];

const Hero = () => {
  const heroRef = useRef(null);
  const emblemRef = useRef(null);
  const helmRef = useRef(null);
  const logoRef = useRef(null);
  const glowRef = useRef(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  usePageAnimations(
    ({ gsap, mm, tokens, scope }) => {
      /* ============================================================
         CINEMATIC INTRO (one coordinated timeline, ~4.3 s)
         ocean -> helm -> logo -> waves -> settle -> text -> CTA
         Everything is hidden/moved ONLY by GSAP, so if GSAP never runs
         the hero is simply shown in its final state.
      ============================================================ */
      mm.add(
        {
          motion: tokens.breakpoints.motionAllowed,
          reduce: "(prefers-reduced-motion: reduce)",
          desktop: tokens.breakpoints.desktop,
        },
        (context) => {
          const { motion, reduce, desktop } = context.conditions;
          const hero = scope.current;
          if (!hero || (!motion && !reduce)) return;

          const q = gsap.utils.selector(hero);
          const emblem = emblemRef.current;
          const helm = helmRef.current;
          const logo = logoRef.current;
          const glow = glowRef.current;
          const video = q("[data-hero-video]");
          const veil = q("[data-hero-veil]");
          const vignette = q("[data-hero-vignette]");
          const label = q("[data-hero-label]");
          const words = q("[data-hero-word]");
          const sub = q("[data-hero-sub]");
          const desc = q("[data-hero-desc]");
          const ctas = q("[data-hero-cta] > *");
          const scroll = q("[data-hero-scroll]");
          const layers = q("[data-wave-layer]");
          const tracks = q("[data-wave-track]");

          /* ---------- Reduced motion: gentle fade only ---------- */
          if (reduce) {
            gsap.fromTo(
              [emblem, label, words, sub, desc, ctas, scroll],
              { opacity: 0 },
              { opacity: 1, duration: 0.5, stagger: 0.05, ease: "power1.out", clearProps: "opacity" }
            );
            return;
          }

          /* ---------- Full sequence ---------- */
          const introScale = desktop ? 1.35 : 1.15;
          const spin = desktop ? 160 : 70; // lighter rotation on small screens

          // Intro position = centre of the hero (transforms only, no layout shift)
          const hr = hero.getBoundingClientRect();
          const er = emblem.getBoundingClientRect();
          const dx = hr.left + hr.width / 2 - (er.left + er.width / 2);
          const dy = hr.top + (hr.height - 140) / 2 - (er.top + er.height / 2);

          // Starting state (set immediately, before the first frame)
          gsap.set(emblem, { x: dx, y: dy, scale: introScale });
          gsap.set(helm, { opacity: 0, scale: 0.8, rotation: -spin });
          gsap.set(glow, { opacity: 0, scale: 0.8 });
          gsap.set(logo, { opacity: 0, scale: 0.86 });
          gsap.set(layers, { yPercent: 100 });
          gsap.set(veil, { opacity: 0.7 });
          gsap.set(vignette, { opacity: 1 });
          gsap.set(video, { scale: 1.18 });
          gsap.set(label, { opacity: 0, y: 14 });
          gsap.set(words, { yPercent: 115 });
          gsap.set([sub, desc], { opacity: 0, y: 16 });
          gsap.set(ctas, { opacity: 0, y: 18 });
          gsap.set(scroll, { opacity: 0 });

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl
            /* PHASE 1: the ocean (video is never touched, only its framing) */
            .addLabel("ocean", 0)
            .to(video, { scale: 1, duration: 4.4, ease: "power2.out" }, "ocean")
            .to(veil, { opacity: 0, duration: 2.8, ease: "power2.inOut" }, "ocean+=0.2")

            /* PHASE 2: the helm emerges and turns, decelerating to a rest */
            .addLabel("helm", 0.35)
            .to(glow, { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" }, "helm")
            .to(helm, { opacity: 1, scale: 1, rotation: 0, duration: 1.6, ease: "power3.out" }, "helm")

            /* PHASE 3: the logo reveals upright in the centre */
            .addLabel("logo", 1.15)
            .to(logo, { opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }, "logo")

            /* PHASE 4: turquoise waves sweep in across the lower scene */
            .addLabel("waves", 1.55)
            .to(layers, { yPercent: 0, duration: 1.2, stagger: 0.12, ease: "power3.out" }, "waves")

            /* PHASE 7 (starts early so the text never collides with the helm):
               the emblem settles into its final spot and the frame opens up */
            .addLabel("settle", 2.0)
            .to(
              emblem,
              { x: 0, y: 0, scale: 1, duration: 1.05, ease: "power2.inOut", clearProps: "transform" },
              "settle"
            )
            .to(vignette, { opacity: 0.45, duration: 1.2, ease: "power2.inOut" }, "settle")

            /* PHASE 5: text */
            .addLabel("text", 2.65)
            .to(label, { opacity: 1, y: 0, duration: 0.5, clearProps: "transform,opacity" }, "text")
            .to(
              words,
              { yPercent: 0, duration: 0.75, stagger: 0.065, ease: "power4.out", clearProps: "transform" },
              "text+=0.12"
            )
            .to(sub, { opacity: 1, y: 0, duration: 0.6, clearProps: "transform,opacity" }, "text+=0.6")
            .to(desc, { opacity: 1, y: 0, duration: 0.6, clearProps: "transform,opacity" }, "text+=0.8")

            /* PHASE 6: CTAs (existing buttons, untouched) */
            .addLabel("cta", 3.45)
            .to(
              ctas,
              { opacity: 1, y: 0, duration: 0.55, stagger: 0.09, clearProps: "transform,opacity" },
              "cta"
            )
            .to(scroll, { opacity: 1, duration: 0.45, clearProps: "opacity" }, "cta+=0.35");

          /* Endless, seamless wave drift (each layer slides exactly one wave period) */
          tracks.forEach((track) => {
            const shift = parseFloat(track.dataset.shift);
            const dir = parseFloat(track.dataset.dir);
            const dur = parseFloat(track.dataset.dur);
            gsap.fromTo(
              track,
              { xPercent: dir === 1 ? -shift : 0 },
              { xPercent: dir === 1 ? 0 : -shift, duration: dur, ease: "none", repeat: -1 }
            );
          });

          gsap.to("[data-hero-scroll-dot]", {
            y: 6,
            duration: 1.35,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
          });

          /* Never make anyone wait: any scroll / tap / key jumps to the final state */
          const skip = () => tl.progress(1);
          const events = ["wheel", "touchstart", "keydown", "pointerdown"];
          events.forEach((e) => window.addEventListener(e, skip, { once: true, passive: true }));
          return () => events.forEach((e) => window.removeEventListener(e, skip));
        }
      );

      /* Scroll parallax on the video layer (unchanged from the original hero) */
      mm.add(
        `${tokens.breakpoints.motionAllowed} and ${tokens.breakpoints.desktop}`,
        () => {
          gsap.fromTo(
            "[data-hero-bg]",
            { yPercent: 0, scale: 1.08 },
            {
              yPercent: 10,
              scale: 1.08,
              ease: tokens.ease.none,
              scrollTrigger: {
                trigger: scope.current,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      );
    },
    { scope: heroRef, refreshOnMount: false }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[720px] w-full items-center justify-center overflow-hidden bg-[#0D2137] pb-44 pt-24 lg:min-h-[760px] lg:pb-52 lg:pt-32"
    >
      {/* Background video: source, autoplay, loop and object-fit unchanged.
          The intro only scales this element; it never pauses or restarts it. */}
      <div data-hero-bg className="pointer-events-none absolute inset-0 h-full w-full">
        <video
          data-hero-video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center filter brightness-[0.85] contrast-[1.05]"
        >
          <source src={SakouBg} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      </div>

      {/* Dark navy overlays (existing) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D2137]/80 via-[#0D223F]/60 to-[#0D2137]/90" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0D2137_90%)] opacity-60" />
      {/* Intro-only layers: start dark / tight, ease open during the sequence */}
      <div data-hero-veil className="pointer-events-none absolute inset-0 bg-[#0D2137] opacity-0" />
      <div
        data-hero-vignette
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0D2137_100%)] opacity-[0.45]"
      />

      {/* Ambient glows (existing) */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-[#00BFA5]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-1/3 h-80 w-80 rounded-full bg-[#1FC7B5]/10 blur-3xl" />

      {/* Animated ocean waves (behind the content, translucent) */}
      <HeroWaves className="z-[5] h-40 sm:h-48 lg:h-56" />

      {/* Content: helm emblem + copy */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1080px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-14">
        {/* Helm + logo emblem */}
        <div
          ref={emblemRef}
          className="relative mx-auto aspect-square w-[210px] will-change-transform sm:w-[270px] lg:w-[340px]"
        >
          <div
            ref={glowRef}
            aria-hidden="true"
            className="absolute -inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(0,191,165,0.28)_0%,rgba(0,191,165,0.1)_45%,transparent_70%)]"
          />
          {/* Rotating helm (transparent PNG, centred exactly on the wheel hub) */}
          <img
            ref={helmRef}
            src={HelmImg}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-contain will-change-transform"
          />
          {/* Real logo: upright, never rotates with the helm */}
          <div className="absolute inset-0 grid place-items-center">
            <div
              ref={logoRef}
              style={{ width: `${HELM_DISC}%` }}
              className="aspect-square overflow-hidden rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
            >
              <img src={SakouLogo} alt="Sakou Food Logo" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>

        {/* Copy (unchanged wording) */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div data-hero-label className="mb-3 flex items-center gap-2">
            <span className="font-cairo-bold text-xs font-bold uppercase tracking-[0.2em] text-[#1FC7B5]">
              High Grade Canned Seafood
            </span>
            <MarineLineAccent className="hidden sm:block" color="#1FC7B5" />
          </div>

          {/* Each word sits in a mask and slides up into view */}
          <h1
            aria-label="From the depth of the seas"
            className="font-cairo-bold text-3xl font-bold leading-[1.12] text-white [text-shadow:0_2px_18px_rgba(7,20,36,0.55)] sm:text-4xl lg:text-5xl"
          >
            {HEADING_WORDS.map((word, i) => (
              <span key={`${word}-${i}`} aria-hidden="true" className="mr-[0.27em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span data-hero-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <h2
            data-hero-sub
            className="mt-2 font-cairo-bold text-lg font-bold text-[#1FC7B5] [text-shadow:0_2px_14px_rgba(7,20,36,0.5)] sm:text-xl lg:text-2xl"
          >
            STRAIGHT TO YOUR PLATES
          </h2>

          <p
            data-hero-desc
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 [text-shadow:0_1px_12px_rgba(7,20,36,0.6)] sm:text-base"
          >
            Supplying global markets with sustainably sourced, certified tuna and sardine products crafted to the most exacting international export standards.
          </p>

          {/* CTA Buttons (same components, routes and handlers as before) */}
          <div data-hero-cta className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-6 lg:justify-start">
            <Button
              variant="secondary"
              onClick={() => scrollToSection("contact")}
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
        </div>
      </div>

      {/* Scroll indicator (existing), centred above the waves */}
      <div className="absolute inset-x-0 bottom-20 z-10 flex justify-center lg:bottom-24">
        <button
          type="button"
          data-hero-scroll
          onClick={() => scrollToSection("products")}
          aria-label="Scroll to selected seafood range"
          className="inline-flex flex-col items-center gap-1.5 text-white/75 transition-colors hover:text-[#1FC7B5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00BFA5]"
        >
          <span className="font-cairo-bold text-[10px] font-bold uppercase tracking-[0.22em]">Explore</span>
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/40 p-1">
            <span data-hero-scroll-dot className="h-1.5 w-1 rounded-full bg-[#1FC7B5]" />
          </span>
          <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
        </button>
      </div>

      {/* Existing white ocean wave into the next section */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <OceanWave fill="#FFFFFF" height="h-10 sm:h-14 lg:h-16" />
      </div>
    </section>
  );
};

export default Hero;