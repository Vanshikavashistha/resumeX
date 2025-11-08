import React from "react";
import howItWorksImg from "../../assets/how-it-works.png"; // ✅ your image import

function HowItWorks() {
  return (
    <section
  id="features"
  className="relative py-24 bg-[#000002] text-white overflow-hidden"
>
  {/* upside-down blue semi circle background */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 rotate-180 w-[120vw] h-[90vh] rounded-t-full bg-gradient-to-t from-indigo-800 via-indigo-500 to-transparent opacity-15 blur-3xl pointer-events-none"></div>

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

      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-indigo-400 font-medium bg-indigo-950 border border-indigo-800 rounded-full px-8 py-2 w-max mx-auto text-lg">
          How It Works
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold mt-6">
          Create Your Resume in{" "}
          <span className="text-indigo-400">3 Simple Steps</span>
        </h2>
        <p className="text-slate-300 max-w-2xl mx-auto mt-4 text-lg">
          No complicated setup. No design skills. Just a few clicks and you’re
          done.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 px-6 md:px-10">
        {/* ✅ Local image instead of Unsplash */}
        <img
          src={howItWorksImg}
          alt="Resume creation steps"
          className="max-w-sm w-full rounded-xl shadow-lg"
        />

        <div className="flex flex-col gap-10 mt-6 md:mt-0">
          {/* Step 1 */}
          <div className="flex items-start gap-5">
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-[2px] rounded-full">
              <div className="bg-[#000002] rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold text-indigo-400">
                1
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Pick a Template</h3>
              <p className="text-slate-400 text-base mt-2">
                Choose from modern, professional templates that fit your
                industry and style.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-5">
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-[2px] rounded-full">
              <div className="bg-[#000002] rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold text-indigo-400">
                2
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Fill in Your Details</h3>
              <p className="text-slate-400 text-base mt-2">
                Add your education, experience, and skills — or let AI generate
                it for you.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-5">
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-[2px] rounded-full">
              <div className="bg-[#000002] rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold text-indigo-400">
                3
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Preview & Download</h3>
              <p className="text-slate-400 text-base mt-2">
                Instantly preview your resume, make edits, and download the
                final PDF version.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
