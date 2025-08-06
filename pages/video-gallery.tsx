import Image from "next/image";
import Head from "next/head";
import { useState, useEffect, useRef } from "react";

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

const videoGallery = [
  {
    id: 1,
    title: "Green Valley Master Plan",
    description:
      "Complete overview of our sustainable residential community development",
    thumbnail: "/projects/green-valley-1.jpg",
    videoUrl: "#", // Replace with actual video URL
    duration: "4:25",
    category: "Overview",
  },
  {
    id: 2,
    title: "Construction Timeline",
    description: "Watch our progress from groundbreaking to completion",
    thumbnail: "/projects/green-valley-2.jpg",
    videoUrl: "#", // Replace with actual video URL
    duration: "3:15",
    category: "Progress",
  },
  {
    id: 3,
    title: "Eco-Friendly Innovation",
    description:
      "Discover our green building technologies and sustainable practices",
    thumbnail: "/projects/green-valley-3.jpg",
    videoUrl: "#", // Replace with actual video URL
    duration: "5:30",
    category: "Technology",
  },
  {
    id: 4,
    title: "Community Life",
    description: "Experience daily life in our vibrant Green Valley community",
    thumbnail: "/projects/green-valley-1.jpg",
    videoUrl: "#", // Replace with actual video URL
    duration: "3:45",
    category: "Lifestyle",
  },
  {
    id: 5,
    title: "Smart Home Features",
    description: "Tour the cutting-edge smart technology in our homes",
    thumbnail: "/projects/green-valley-2.jpg",
    videoUrl: "#", // Replace with actual video URL
    duration: "2:50",
    category: "Technology",
  },
  {
    id: 6,
    title: "Resident Stories",
    description: "Hear from families who call Green Valley home",
    thumbnail: "/projects/green-valley-3.jpg",
    videoUrl: "#", // Replace with actual video URL
    duration: "6:12",
    category: "Testimonials",
  },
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

export default function VideoGallery() {
  const [current, setCurrent] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");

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

  // Filter videos by category
  const filteredVideos =
    filterCategory === "All"
      ? videoGallery
      : videoGallery.filter((video) => video.category === filterCategory);

  const categories = [
    "All",
    ...Array.from(new Set(videoGallery.map((video) => video.category))),
  ];

  // Animation refs for sections
  const [sliderRef, sliderVisible] = useScrollAnimation();
  const [videoRef, videoVisible] = useScrollAnimation();
  const [descRef, descVisible] = useScrollAnimation();
  const [descLeftRef, descLeftVisible] = useScrollAnimation();
  const [descRightRef, descRightVisible] = useScrollAnimation();

  return (
    <>
      <Head>
        <title>Video Gallery | Probashi Palli Group</title>
      </Head>
      {/* Header/Navbar */}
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

        {/* Video Gallery Section */}
        <section
          ref={videoRef}
          className={`py-20 bg-gradient-to-r from-black via-[#0d2f1c] to-black relative transition-all duration-1000 ${
            videoVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold text-[#FFD700] mb-4 bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] bg-clip-text text-transparent">
                Explore Green Valley
              </h2>
              <p className="text-xl text-[#FFD700]/80 max-w-3xl mx-auto font-light">
                Immerse yourself in the Green Valley experience through our
                comprehensive video collection
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-[#FFA500] mx-auto mt-6 rounded-full"></div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilterCategory(category)}
                  className={`px-6 py-3 rounded-full border-2 font-semibold transition-all duration-300 ${
                    filterCategory === category
                      ? "bg-[#FFD700] text-black border-[#FFD700] shadow-lg"
                      : "bg-transparent text-[#FFD700] border-[#FFD700]/50 hover:border-[#FFD700] hover:bg-[#FFD700]/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video, idx) => (
                <div
                  key={video.id}
                  className="group bg-gradient-to-br from-black/90 via-[#0d2f1c]/80 to-black/90 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-[#FFD700]/20 hover:shadow-3xl transform hover:scale-[1.02] transition-all duration-500 relative"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  {/* Video Thumbnail */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

                    {/* Play button overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                      <button
                        onClick={() => setSelectedVideo(video)}
                        className="w-20 h-20 bg-gradient-to-r from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300 group-hover:scale-125 border-4 border-white/20"
                      >
                        <svg
                          className="w-10 h-10 text-black ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                    </div>

                    {/* Category badge */}
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black px-3 py-1 rounded-full text-xs font-bold">
                      {video.category}
                    </div>

                    {/* Duration badge */}
                    <div className="absolute bottom-4 right-4 bg-black/80 text-[#FFD700] px-3 py-1 rounded-full text-sm font-semibold border border-[#FFD700]/30">
                      {video.duration}
                    </div>

                    {/* Animated elements */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#FFD700]/10 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  </div>

                  {/* Video Info */}
                  <div className="p-6 relative">
                    <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-[#FFD700]/5 to-transparent rounded-full blur-lg"></div>

                    <h3 className="text-xl font-bold text-[#FFD700] mb-3 relative z-10 group-hover:text-[#FFA500] transition-colors leading-tight">
                      {video.title}
                    </h3>
                    <p className="text-[#FFD700]/70 text-sm leading-relaxed mb-4 relative z-10">
                      {video.description}
                    </p>

                    {/* Watch button */}
                    <button
                      onClick={() => setSelectedVideo(video)}
                      className="flex items-center gap-2 text-[#FFD700] hover:text-[#FFA500] transition-all duration-300 font-semibold relative z-10 group-hover:gap-3"
                    >
                      <svg
                        className="w-5 h-5 transition-transform group-hover:scale-110"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Watch Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* No videos message */}
            {filteredVideos.length === 0 && (
              <div className="text-center py-12">
                <p className="text-[#FFD700]/60 text-lg">
                  No videos found for this category.
                </p>
              </div>
            )}
          </div>

          {/* Video Modal */}
          {selectedVideo && (
            <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-gradient-to-br from-black via-[#0d2f1c] to-black rounded-3xl border border-[#FFD700]/30 max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-[#FFD700]/20 bg-gradient-to-r from-[#0d2f1c]/50 to-transparent">
                  <div>
                    <h3 className="text-2xl font-bold text-[#FFD700] mb-1">
                      {selectedVideo.title}
                    </h3>
                    <span className="inline-block bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black px-2 py-1 rounded-full text-xs font-bold">
                      {selectedVideo.category}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="text-[#FFD700] hover:text-[#FFA500] transition-colors p-2 hover:bg-[#FFD700]/10 rounded-full"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Video Player Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-[#0d2f1c] to-black flex items-center justify-center m-6 rounded-2xl border border-[#FFD700]/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-emerald-500/5"></div>
                  <div className="text-center relative z-10">
                    <div className="w-24 h-24 bg-gradient-to-r from-[#FFD700]/20 to-[#FFA500]/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#FFD700]/30">
                      <svg
                        className="w-12 h-12 text-[#FFD700]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <p className="text-[#FFD700] text-xl font-semibold mb-2">
                      Video Player Integration
                    </p>
                    <p className="text-[#FFD700]/70 text-sm max-w-md mx-auto mb-4">
                      {selectedVideo.description}
                    </p>
                    <div className="text-[#FFD700]/60 text-sm">
                      Duration: {selectedVideo.duration}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
