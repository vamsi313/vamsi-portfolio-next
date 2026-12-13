import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useCinematicScroll(motion, introActive) {
  useEffect(() => {
    if (!motion || introActive) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        ".hero-name-line > span",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.13, ease: "power4.out" },
      );
      gsap.fromTo(
        ".hero-intro-copy, .hero-intro-actions, .hero-id-card",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.25,
          ease: "power3.out",
        },
      );
      gsap.to(".hero-name", {
        y: -65,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: ".cosmic-hero",
          start: "top top",
          end: "bottom 10%",
          scrub: 1,
        },
      });
      gsap.to(".universe-frame", {
        y: 100,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: ".cosmic-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.utils
        .toArray("[data-cinema-reveal], [data-reveal]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 92%", once: true },
            },
          );
        });
      gsap.utils.toArray(".story-principle").forEach((element, index) => {
        gsap.fromTo(
          element,
          { x: index % 2 ? 30 : -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          },
        );
      });
      const timer = setTimeout(() => ScrollTrigger.refresh(), 150);
      return () => clearTimeout(timer);
    });
    return () => context.revert();
  }, [motion, introActive]);
}
