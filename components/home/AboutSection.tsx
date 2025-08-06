import { useRef, useEffect, useState } from "react";
import Image from "next/image";

// Green Valley style scroll animation hook
function useScrollAnimation(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible] as const;
}

export default function AboutSection() {
  const [leftRef, leftVisible] = useScrollAnimation(0.15);
  const [rightRef, rightVisible] = useScrollAnimation(0.15);

  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
        {/* Left Side: Text */}
        <div
          ref={leftRef}
          className={`w-full md:w-1/2 text-left transition-all duration-1000 ease-[cubic-bezier(.77,0,.18,1)] will-change-transform
            ${
              leftVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }
          `}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-4">
            About Us
          </h2>
          <h3 className="text-xl md:text-2xl text-[#FFD700]/90 mb-2 font-semibold">
            Building Sustainable Communities
          </h3>
          <p className="text-[#FFD700]/80 text-lg mb-4">
            Probashi Palli Group is dedicated to building sustainable
            communities and providing exceptional real estate solutions for our
            clients.
          </p>
          <p className="text-[#FFD700]/60">
            We focus on transparency, trust, and long-term value for every
            client and every project.
          </p>
          <p className="text-[#FFD700]/70">
            We focus on transparency, trust, and long-term value for every
            client and every project.
          </p>
        </div>
        {/* Right Side: Image */}
        <div
          ref={rightRef}
          className={`w-full md:w-1/2 flex justify-center transition-all duration-1000 ease-[cubic-bezier(.77,0,.18,1)] will-change-transform
            ${
              rightVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-16"
            }
          `}
        >
          <div className="rounded-2xl overflow-hidden shadow-lg border border-[#FFD700]/20 w-full max-w-md h-full flex">
            <Image
              src="/images/projects/about.jpg"
              alt="About Probashi Palli Group"
              width={500}
              height={500}
              className="object-cover w-full h-full"
              style={{ minHeight: "300px", height: "100%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
