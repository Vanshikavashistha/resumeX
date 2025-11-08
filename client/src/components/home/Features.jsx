import React from "react";

function Features() {
  const featuresData = [

    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-indigo-400 size-8 mt-4 drop-shadow-[0_0_6px_#6366f1]"
        >
          <path d="M3 5h18M8 3v4m8-4v4M3 9h18v11H3z" />
        </svg>
      ),
      title: "Smart Resume Builder",
      description:
        "Create stunning, ATS-optimized resumes with modern templates and AI-powered content assistance.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-indigo-400 size-8 mt-4 drop-shadow-[0_0_6px_#818cf8]"
        >
          <path d="M12 1v22M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
          <path d="M9 9h6M9 13h4" />
        </svg>
      ),
      title: "Beautiful Templates",
      description:
        "Choose from elegant, minimalist designs that perfectly fit your professional personality.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-indigo-400 size-8 mt-4 drop-shadow-[0_0_6px_#6366f1]"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      title: "AI-Powered Writing",
      description:
        "Skip the blank page — our AI helps you write strong, tailored lines that stand out.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-indigo-400 size-8 mt-4 drop-shadow-[0_0_6px_#818cf8]"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      ),
      title: "Instant Export",
      description:
        "Download your polished resume in one click or share it instantly with recruiters.",
    },
  ];
  

  return (
    <section
  id="features"
  className="relative py-24 bg-[#000002] text-white overflow-hidden"
>
  {/* Background Blue Semi Circle */}
<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] h-[90vh] rounded-t-full bg-gradient-to-t from-indigo-800 via-indigo-500 to-transparent opacity-15 blur-3xl pointer-events-none"></div>

  {/* soft indigo glow background to match Hero */}
  <svg
    className="absolute -z-10 w-full blur-3xl opacity-80"
    viewBox="0 0 1440 676"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="-92"
      y="-948"
      width="1624"
      height="1624"
      rx="812"
      fill="url(#b)"
    />
    <defs>
      <radialGradient
        id="b"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="rotate(90 428 292)scale(812)"
      >
        <stop offset=".63" stopColor="#6C63FF" stopOpacity="0.25" />
        <stop offset="1" stopColor="#4F46E5" stopOpacity="0.9" />
      </radialGradient>
    </defs>
  </svg>


      {/* heading */}
      <div className="text-center relative z-10">
        <p className="text-indigo-400 font-medium bg-indigo-950 border border-indigo-800 rounded-full px-8 py-2 w-max mx-auto text-lg">
          Features
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold mt-6">
          Build Smarter, <span className="text-indigo-400">Faster</span>, Better
        </h2>
        <p className="mt-3 text-slate-300 max-w-xl mx-auto">
          Everything you need to create a standout resume — simple, powerful, and fast.
        </p>
      </div>

      {/* feature cards */}
      <div className="flex flex-wrap justify-center gap-8 mt-16 px-6 relative z-10">
        {featuresData.map((feature, i) => (
          <div
            key={i}
            className="group max-w-xs w-full rounded-2xl p-[1px] bg-gradient-to-br from-indigo-500/30 to-transparent hover:from-indigo-600/40 transition-transform hover:-translate-y-1 hover:shadow-[0_0_30px_-10px_#4F46E5]"
          >
            <div className="bg-[#09090f] border border-slate-800 rounded-2xl p-6 h-full">
              {feature.icon}
              <h3 className="text-lg font-semibold mt-4 group-hover:text-indigo-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mt-2">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
