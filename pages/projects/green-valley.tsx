import Image from "next/image";
import Head from "next/head";
import { useState, useEffect, useRef } from "react";
import Navbar from "../../components/Navbar";

const sliderImages = [
  "/projects/green-valley-1.jpg",
  "/projects/green-valley-2.jpg",
  "/projects/green-valley-3.jpg",
];

const features = [
  "Eco-friendly materials & design",
  "Community parks and green spaces",
  "Smart home technology",
  "24/7 security & maintenance",
  "Energy-efficient utilities",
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

export default function GreenValley() {
  const [current, setCurrent] = useState(0);

  // Autoplay logic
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
        <title>Green Valley | Probashi Palli Group</title>
      </Head>
      {/* Header/Navbar */}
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
              alt={`Green Valley Slide ${current + 1}`}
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
                Green Valley
              </h2>
              <p className="text-[#FFD700]/80 mb-4 text-lg font-light">
                Green Valley is a modern residential community designed for
                sustainable living. Enjoy eco-friendly homes, lush landscapes,
                and a vibrant community atmosphere, all while minimizing your
                environmental footprint.
              </p>
              <p className="text-[#FFD700]/70 text-lg font-light">
                Experience the perfect blend of comfort, technology, and nature
                in a neighborhood built for the future.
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
                Key Features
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
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
