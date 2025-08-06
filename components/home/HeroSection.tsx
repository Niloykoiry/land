import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const sliderImages = [
  {
    src: "/slider/slide1.jpg",
    title: "Welcome to Probashi Palli Group",
    subtitle: "Your trusted partner in real estate and development.",
  },
  {
    src: "/slider/slide2.jpg",
    title: "Building Sustainable Communities",
    subtitle: "Modern living, green spaces, and a brighter future.",
  },
  {
    src: "/slider/slide3.jpg",
    title: "Invest With Confidence",
    subtitle: "Secure, transparent, and rewarding property solutions.",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current]);

  const goToSlide = (idx: number) => setCurrent(idx);
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % sliderImages.length);
  const prevSlide = () =>
    setCurrent(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length
    );

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center bg-black overflow-hidden"
      style={{ minHeight: "100vh", paddingTop: "88px" }} // Add paddingTop equal to navbar height
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://videos.pexels.com/video-files/31296660/13362769_2560_1440_60fps.mp4"
          type="video/mp4"
        />
        {/* Fallback image if video doesn't load */}
        <Image
          src="/slider/slide1.jpg"
          alt="Hero background"
          fill
          className="object-cover w-full h-full"
        />
      </video>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90 z-10" />
      {/* Content */}
      <div className="relative z-20 w-full max-w-3xl mx-auto text-center py-24 px-4 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold text-[#FFD700] mb-4 drop-shadow-lg">
          Welcome to Probashi Palli Group
        </h1>
        <p className="text-[#FFD700]/80 text-lg md:text-2xl mb-8 drop-shadow">
          Your trusted partner in real estate and development.
        </p>
        <a
          href="/contact"
          className="inline-block bg-[#FFD700] text-black font-bold px-8 py-4 rounded-full shadow hover:bg-[#e6c200] transition text-lg"
        >
          Get Started
        </a>
      </div>
    </section>
  );
}
