import Head from "next/head";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";

const sliderImages = [
  "/booking/booking-1.jpg",
  "/booking/booking-2.jpg",
  "/booking/booking-3.jpg",
];

// Animation hook for scroll effect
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

export default function BookingForm() {
  const [current, setCurrent] = useState(0);
  const [sliderRef, sliderVisible] = useScrollAnimation();
  const [formRef, formVisible] = useScrollAnimation();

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

  return (
    <>
      <Head>
        <title>Booking Form | Probashi Palli Group</title>
      </Head>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-black via-[#0d2f1c] to-black font-sans overflow-x-hidden flex flex-col pt-16">
        {/* Hero Slider */}
        <section
          ref={sliderRef}
          className={`pt-12 pb-10 px-0 transition-all duration-1000 ${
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
              alt={`Booking Slide ${current + 1}`}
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

        {/* Booking Form Preview */}
        <section
          ref={formRef}
          className={`py-16 transition-all duration-1000 flex justify-center ${
            formVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-black/80 rounded-2xl shadow-xl p-8 border border-[#FFD700]/20 max-w-2xl w-full flex flex-col items-center">
            <h2 className="text-3xl font-bold text-[#FFD700] mb-6 text-center">
              Booking Form Preview
            </h2>
            <iframe
              src="/booking-form.pdf"
              title="Booking Form PDF"
              className="w-full h-[500px] rounded-lg border border-[#FFD700]/30 mb-6 bg-white"
            />
            <a
              href="/booking-form.pdf"
              download
              className="inline-block bg-[#FFD700] text-black font-bold px-6 py-3 rounded-full shadow hover:bg-[#e6c200] transition"
            >
              Download Booking Form PDF
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
