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

const futureProjects = [
  "Probashi Lake City",
  "Golden Residency",
  "Smart City Project",
  "Eco Dream Valley",
  "Skyline Heights",
];

export default function FutureSection() {
  const [leftRef, leftVisible] = useScrollAnimation(0.15);
  const [rightRef, rightVisible] = useScrollAnimation(0.15);

  return (
    <section
      id="future"
      className="py-20 bg-gradient-to-b from-black via-[#0d2f1c] to-black"
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
        {/* Left Side: Image */}
        <div
          ref={leftRef}
          className={`w-full md:w-1/2 flex justify-center transition-all duration-1000 ease-[cubic-bezier(.77,0,.18,1)] will-change-transform
            ${
              leftVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }
          `}
        >
          <div className="rounded-2xl overflow-hidden shadow-lg border border-[#FFD700]/20 w-full max-w-md h-full flex">
            <Image
              src="/images/projects/futureprojects.jpg"
              alt="Future Projects"
              width={500}
              height={500}
              className="object-cover w-full h-full"
              style={{ minHeight: "300px", height: "100%" }}
            />
          </div>
        </div>
        {/* Right Side: Future Items */}
        <div
          ref={rightRef}
          className={`w-full md:w-1/2 transition-all duration-1000 ease-[cubic-bezier(.77,0,.18,1)] will-change-transform
            ${
              rightVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-16"
            }
          `}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-4">
            Upcoming Projects
          </h2>
          <p className="text-[#FFD700]/80 text-lg mb-8">
            Discover our vision for the future—innovative, sustainable, and
            community-focused developments.
          </p>
          <ul className="space-y-5">
            {futureProjects.map((project, idx) => (
              <li key={project} className="flex items-center gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FFD700]/20 border-2 border-[#FFD700]">
                  <svg
                    className="w-5 h-5 text-[#FFD700]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="#FFD700"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-lg text-[#FFD700] font-semibold">
                  {project}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
