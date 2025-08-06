import { useState } from "react";
import { useRouter } from "next/router";

const navOptions = [
  { label: "Home", href: "/" },
  {
    label: "Projects",
    submenu: [
      { label: "Green Valley", href: "/projects/green-valley" },
      { label: "Skyline Towers", href: "/projects/skyline-towers" },
      { label: "Business Hub", href: "/projects/business-hub" },
      { label: "Eco Homes", href: "/projects/eco-homes" },
    ],
  },
  { label: "Brochure", href: "/brochure" },
  { label: "Booking Form", href: "/booking-form" },
  { label: "Gallery", href: "/video-gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const router = useRouter();

  // Helper to check if a nav item is active
  const isActive = (option: (typeof navOptions)[number]) => {
    if (option.label === "Home") return router.pathname === "/";
    if (option.label === "Brochure") return router.pathname === "/brochure";
    if (option.label === "Booking Form")
      return router.pathname === "/booking-form";
    if (option.label === "Gallery") return router.pathname === "/video-gallery";
    if (option.label === "Contact") return router.pathname === "/contact";
    if (option.label === "Projects" && option.submenu) {
      return option.submenu.some((sub) => router.pathname === sub.href);
    }
    return router.pathname === option.href;
  };

  const isProjectActive = (sub: { label: string; href: string }) =>
    router.pathname === sub.href;

  return (
    <nav
      className="w-full fixed top-0 left-0 z-30 border-b border-[#FFD700]/10 bg-black/30 backdrop-blur-md" // Removed shadow-lg
      style={{ minHeight: "88px" }}
    >
      <div
        className="max-w-7xl mx-auto px-4 flex items-center justify-between"
        style={{ minHeight: "88px" }}
      >
        {/* Logo and Brand - clickable */}
        <a
          href="/"
          className="flex items-center gap-2 text-2xl font-extrabold tracking-widest text-[#FFD700] drop-shadow-lg hover:text-white transition"
          style={{ minHeight: "56px" }}
        >
          <svg
            className="w-7 h-7 text-[#FFD700]"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="#FFD700"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M8 12l2 2 4-4"
              stroke="#FFD700"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          Probashi Palli
        </a>
        <ul className="hidden md:flex space-x-8 h-full items-center">
          {navOptions.map((option) =>
            option.submenu ? (
              <li
                key={option.label}
                className="relative flex items-center h-full"
                onMouseEnter={() => setProjectsOpen(true)}
                onMouseLeave={() => setProjectsOpen(false)}
              >
                <button
                  className={`font-bold transition-all duration-200 px-3 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-[#FFD700] flex items-center gap-1 ${
                    isActive(option)
                      ? "bg-[#FFD700] text-black font-bold shadow-lg"
                      : "text-[#FFD700] hover:text-black hover:bg-[#FFD700]/90"
                  }`}
                  type="button"
                  style={{
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                  }}
                  onClick={() => setProjectsOpen((open) => !open)}
                >
                  {option.label}
                  <svg
                    className={`w-4 h-4 ml-1 transition-transform duration-300 ${
                      projectsOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <ul
                  className={`absolute left-1/2 -translate-x-1/2 ${
                    projectsOpen
                      ? "top-[60px] opacity-100 visible"
                      : "top-[50px] opacity-0 invisible"
                  } w-52 bg-black/90 rounded-xl shadow-xl transition-all duration-200 z-50`}
                  style={{ minWidth: "200px" }}
                >
                  {option.submenu.map((sub) => (
                    <li key={sub.label}>
                      <a
                        href={sub.href}
                        className={`block px-5 py-3 rounded-xl transition-all duration-200 ${
                          isProjectActive(sub)
                            ? "bg-[#FFD700]/20 text-white font-bold"
                            : "text-[#FFD700] hover:bg-[#FFD700]/20 hover:text-white"
                        }`}
                        style={{
                          transition: "background 0.2s, color 0.2s",
                        }}
                      >
                        {sub.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={option.label} className="flex items-center h-full">
                <a
                  href={option.href}
                  className={`font-bold transition-all duration-200 px-4 py-1 rounded-3xl focus:outline-none focus:ring-2 focus:ring-[#FFD700] ${
                    isActive(option)
                      ? "bg-[#FFD700] text-black font-bold shadow-lg"
                      : "text-[#FFD700] hover:text-black hover:bg-[#FFD700]/90"
                  }`}
                  style={{
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                    transition: "background 0.3s, color 0.3s",
                  }}
                >
                  {option.label}
                </a>
              </li>
            )
          )}
        </ul>
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setNavOpen((open) => !open)}
            className="text-[#FFD700] focus:outline-none"
            aria-label="Toggle navigation"
          >
            {navOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#FFD700"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#FFD700"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8h16M4 16h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
      {/* Mobile nav */}
      {navOpen && (
        <ul className="md:hidden absolute top-[88px] left-0 w-full bg-black/70 backdrop-blur-md shadow-lg flex flex-col items-center py-4 space-y-2 animate-fade-in-down z-40">
          {navOptions.map((option) =>
            option.submenu ? (
              <li key={option.label} className="w-full text-center">
                <details open={isActive(option)}>
                  <summary
                    className={`block py-2 font-medium rounded-full transition-all duration-200 cursor-pointer ${
                      isActive(option)
                        ? "bg-[#FFD700] text-black font-bold"
                        : "text-[#FFD700] hover:text-black hover:bg-[#FFD700]/80"
                    }`}
                  >
                    {option.label}
                  </summary>
                  <ul>
                    {option.submenu.map((sub) => (
                      <li key={sub.label}>
                        <a
                          href={sub.href}
                          className={`block py-2 px-6 rounded transition-all duration-200 ${
                            isProjectActive(sub)
                              ? "bg-[#FFD700]/20 text-white font-bold"
                              : "text-[#FFD700] hover:bg-[#FFD700]/20 hover:text-white"
                          }`}
                          onClick={() => setNavOpen(false)}
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={option.label} className="w-full text-center">
                <a
                  href={option.href}
                  className={`block py-2 font-medium rounded-full transition-all duration-200 ${
                    isActive(option)
                      ? "bg-[#FFD700] text-black font-bold"
                      : "text-[#FFD700] hover:text-black hover:bg-[#FFD700]/80"
                  }`}
                  onClick={() => setNavOpen(false)}
                >
                  {option.label}
                </a>
              </li>
            )
          )}
        </ul>
      )}
    </nav>
  );
}
