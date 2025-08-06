import Image from "next/image";
import Head from "next/head";
import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";

// Example images and features (customize as needed)
const sliderImages = [
  "/projects/brochure-1.jpg",
  "/projects/brochure-2.jpg",
  "/projects/brochure-3.jpg",
];

const features = [
  "Comprehensive project overview",
  "High-resolution images and plans",
  "Downloadable PDF brochure",
  "Contact information and inquiry form",
  "Latest updates and offers",
];

// Animation hook (same as your home page)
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

export default function Brochure() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % sliderImages.length);
  const prevSlide = () =>
    setCurrent(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length
    );

  // Animation refs for sections
  const [sliderRef, sliderVisible] = useScrollAnimation();
  const [descRef, descVisible] = useScrollAnimation();
  const [descLeftRef, descLeftVisible] = useScrollAnimation();
  const [descRightRef, descRightVisible] = useScrollAnimation();

  return (
    <>
      <Head>
        <title>Brochure | Probashi Palli Group</title>
      </Head>
      {/* Header/Navbar */}
      {/* You can reuse your navbar component here if you have one */}
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-black via-[#0d2f1c] to-black font-sans overflow-x-hidden flex flex-col">
        {/* Hero Slider */}
        <section
          ref={sliderRef}
          className={`pt-24 pb-10 px-0 transition-all duration-1000 ${
            sliderVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="w-full max-w-7xl mx-auto relative rounded-none md:rounded-3xl overflow-hidden shadow-2xl border border-[#FFD700]/20">
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#FFD700]/90 text-black rounded-full p-2 shadow-lg hover:bg-[#FFD700] transition z-10"
              aria-label="Previous Slide"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <Image
              src={sliderImages[current]}
              alt={`Brochure Slide ${current + 1}`}
              width={1920}
              height={500}
              className="object-cover w-full h-64 md:h-[420px] transition-all duration-500"
              priority
            />
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#FFD700]/90 text-black rounded-full p-2 shadow-lg hover:bg-[#FFD700] transition z-10"
              aria-label="Next Slide"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            {/* Dots */}
            <div className="flex justify-center mt-4 space-x-2 absolute bottom-4 left-1/2 -translate-x-1/2">
              {sliderImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-3 h-3 rounded-full border-2 border-[#FFD700] ${
                    current === idx ? "bg-[#FFD700]" : "bg-transparent"
                  } transition-all`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Description & Features Section */}
        <section
          ref={descRef}
          className={`py-20 bg-gradient-to-r from-black via-[#1e472a] to-black relative flex-1 transition-all duration-1000 ${
            descVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
            {/* Description */}
            <div
              ref={descLeftRef}
              className={`flex-1 transition-all duration-1000 ${
                descLeftVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-16"
              }`}
            >
              <h2 className="text-4xl font-bold text-[#FFD700] mb-6">
                Brochure
              </h2>
              <p className="text-[#FFD700]/80 mb-4 text-lg font-light">
                Explore our comprehensive brochure to discover all our projects,
                features, and the vision of Probashi Palli Group.
              </p>
              <p className="text-[#FFD700]/70 text-lg font-light">
                Download the PDF, view high-resolution images, and get all the
                information you need in one place.
              </p>
            </div>
            {/* Features */}
            <div
              ref={descRightRef}
              className={`flex-1 bg-black/70 rounded-2xl shadow-xl p-8 border border-[#FFD700]/20 transition-all duration-1000 ${
                descRightVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-16"
              }`}
            >
              <h3 className="text-2xl font-semibold text-[#FFD700] mb-4">
                Brochure Highlights
              </h3>
              <ul className="space-y-4">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1">
                      <svg
                        className="w-6 h-6 text-[#FFD700]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-lg text-[#FFD700]/90">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 bg-[#FFD700] text-black font-bold px-6 py-3 rounded-full shadow hover:bg-[#e6c200] transition"
              >
                Download PDF Brochure
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
