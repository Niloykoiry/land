import Image from "next/image";
import Head from "next/head";
import { useState, useEffect, useRef } from "react";

const contactInfo = [
  {
    icon: "phone",
    title: "Phone",
    details: ["+88 01711-123456", "+88 01811-654321"],
    color: "text-emerald-400",
  },
  {
    icon: "email",
    title: "Email",
    details: ["info@probashipalligroup.com", "sales@probashipalligroup.com"],
    color: "text-blue-400",
  },
  {
    icon: "location",
    title: "Address",
    details: ["123 Green Valley Road", "Dhaka, Bangladesh"],
    color: "text-purple-400",
  },
  {
    icon: "clock",
    title: "Office Hours",
    details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
    color: "text-orange-400",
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

const IconComponent = ({ type, className }) => {
  const icons = {
    phone: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
    email: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    location: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    clock: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12,6 12,12 16,14" />
      </svg>
    ),
  };
  return icons[type] || null;
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    // Reset form
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    alert("Thank you for your message! We will get back to you soon.");
  };

  // Animation refs for sections
  const [sliderRef, sliderVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();
  const [formRef, formVisible] = useScrollAnimation();
  const [infoRef, infoVisible] = useScrollAnimation();

  return (
    <>
      <Head>
        <title>Contact Us | Probashi Palli Group</title>
      </Head>
      {/* Header/Navbar */}
      <div className="min-h-screen bg-gradient-to-b from-black via-[#0d2f1c] to-black font-sans overflow-x-hidden flex flex-col">
        {/* Hero Section */}
        <section
          ref={sliderRef}
          className={`pt-0 pb-0 px-0 transition-all duration-1000 ${
            sliderVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="w-full relative overflow-hidden">
            {/* Hero Image */}
            <div className="relative w-full h-[60vh] md:h-[70vh]">
              <Image
                src="/projects/green-valley-1.jpg"
                alt="Contact Us - Green Valley"
                fill
                className="object-cover"
                priority
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70"></div>

              {/* Hero content overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center max-w-4xl px-4">
                  <h1 className="text-5xl md:text-7xl font-bold text-[#FFD700] mb-6 bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] bg-clip-text text-transparent">
                    Contact Us
                  </h1>
                  <p className="text-xl md:text-2xl text-[#FFD700]/80 mb-8 font-light max-w-2xl mx-auto">
                    Your dream home at Green Valley is just a conversation away
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <div className="flex items-center gap-2 text-[#FFD700]/90">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                      <span>+88 01711-123456</span>
                    </div>
                    <div className="hidden sm:block w-1 h-1 bg-[#FFD700]/50 rounded-full"></div>
                    <div className="flex items-center gap-2 text-[#FFD700]/90">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      <span>info@probashipalligroup.com</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom gradient fade */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent"></div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          ref={contactRef}
          className={`py-20 bg-gradient-to-r from-black via-[#1e472a] to-black relative flex-1 transition-all duration-1000 ${
            contactVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-[#FFD700] mb-4 bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] bg-clip-text text-transparent">
                Get In Touch
              </h2>
              <p className="text-xl text-[#FFD700]/80 max-w-2xl mx-auto font-light">
                Ready to make Green Valley your home? We're here to help you
                every step of the way.
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-[#FFA500] mx-auto mt-6 rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Contact Form */}
              <div
                ref={formRef}
                className={`transition-all duration-1000 ${
                  formVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-16"
                }`}
              >
                <div className="bg-gradient-to-br from-black/90 via-[#0d2f1c]/80 to-black/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-[#FFD700]/20 relative overflow-hidden">
                  {/* Animated background elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFD700]/10 to-transparent rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-xl"></div>

                  <h3 className="text-3xl font-bold text-[#FFD700] mb-8 relative z-10">
                    Send us a Message
                  </h3>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6 relative z-10"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="group">
                        <label className="block text-[#FFD700]/90 text-sm font-semibold mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-black/50 border border-[#FFD700]/30 rounded-xl text-[#FFD700] placeholder-[#FFD700]/50 focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20 transition-all duration-300 group-hover:border-[#FFD700]/50"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="group">
                        <label className="block text-[#FFD700]/90 text-sm font-semibold mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-black/50 border border-[#FFD700]/30 rounded-xl text-[#FFD700] placeholder-[#FFD700]/50 focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20 transition-all duration-300 group-hover:border-[#FFD700]/50"
                          placeholder="+88 01711-123456"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-[#FFD700]/90 text-sm font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-black/50 border border-[#FFD700]/30 rounded-xl text-[#FFD700] placeholder-[#FFD700]/50 focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20 transition-all duration-300 group-hover:border-[#FFD700]/50"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="group">
                      <label className="block text-[#FFD700]/90 text-sm font-semibold mb-2">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-black/50 border border-[#FFD700]/30 rounded-xl text-[#FFD700] focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20 transition-all duration-300 group-hover:border-[#FFD700]/50"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="booking">Plot Booking</option>
                        <option value="pricing">Pricing Information</option>
                        <option value="visit">Schedule a Visit</option>
                        <option value="support">Customer Support</option>
                      </select>
                    </div>

                    <div className="group">
                      <label className="block text-[#FFD700]/90 text-sm font-semibold mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-black/50 border border-[#FFD700]/30 rounded-xl text-[#FFD700] placeholder-[#FFD700]/50 focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20 transition-all duration-300 group-hover:border-[#FFD700]/50 resize-none"
                        placeholder="Tell us about your requirements..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] text-black font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                    >
                      <span className="relative z-10">
                        {isSubmitting ? "Sending Message..." : "Send Message"}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FFA500] via-[#FFD700] to-[#FFA500] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </form>
                </div>
              </div>

              {/* Contact Information */}
              <div
                ref={infoRef}
                className={`transition-all duration-1000 ${
                  infoVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-16"
                }`}
              >
                <div className="space-y-8">
                  {contactInfo.map((info, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-black/90 via-[#0d2f1c]/80 to-black/90 backdrop-blur-xl rounded-2xl p-6 border border-[#FFD700]/20 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 group relative overflow-hidden"
                    >
                      {/* Animated background glow */}
                      <div
                        className={`absolute inset-0 ${info.color.replace(
                          "text-",
                          "bg-"
                        )}/5 rounded-2xl blur-xl group-hover:blur-none transition-all duration-500`}
                      ></div>

                      <div className="flex items-start gap-4 relative z-10">
                        <div
                          className={`${info.color} p-3 bg-black/50 rounded-xl border border-current/20`}
                        >
                          <IconComponent type={info.icon} className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-[#FFD700] mb-2">
                            {info.title}
                          </h4>
                          {info.details.map((detail, detailIdx) => (
                            <p
                              key={detailIdx}
                              className="text-[#FFD700]/80 mb-1 hover:text-[#FFD700] transition-colors cursor-pointer"
                            >
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Section - Full Width */}
            <div className="mt-20">
              <div className="bg-gradient-to-br from-black/90 via-[#0d2f1c]/80 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-[#FFD700]/20 shadow-2xl hover:shadow-3xl transform hover:scale-[1.01] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-3xl"></div>
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#FFD700]/10 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-2xl"></div>

                <h4 className="text-3xl font-bold text-[#FFD700] mb-6 text-center relative z-10">
                  Find Our Location
                </h4>
                <div className="bg-black/50 rounded-2xl h-64 md:h-80 flex items-center justify-center border border-[#FFD700]/20 relative z-10">
                  <div className="text-center">
                    <IconComponent
                      type="location"
                      className="w-16 h-16 text-[#FFD700] mx-auto mb-4"
                    />
                    <p className="text-xl text-[#FFD700]/80 mb-2">
                      Interactive Map Coming Soon
                    </p>
                    <p className="text-[#FFD700]/60">
                      123 Green Valley Road, Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
