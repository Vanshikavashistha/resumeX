import React, { useEffect } from "react";
import { Link } from "react-router-dom";


const Hero = () => {
    useEffect(() => {
        const openMenu = document.getElementById("open-menu");
        const closeMenu = document.getElementById("close-menu");
        const navLinks = document.getElementById("mobile-navLinks");

        const openMenuHandler = () => {
            navLinks.classList.remove("-translate-x-full");
            navLinks.classList.add("translate-x-0");
        };

        const closeMenuHandler = () => {
            navLinks.classList.remove("translate-x-0");
            navLinks.classList.add("-translate-x-full");
        };

        openMenu.addEventListener("click", openMenuHandler);
        closeMenu.addEventListener("click", closeMenuHandler);

        return () => {
            openMenu.removeEventListener("click", openMenuHandler);
            closeMenu.removeEventListener("click", closeMenuHandler);
        };
    }, []);

    return (

        <section className="flex flex-col items-center text-white text-sm bg-[#000002] min-h-screen relative overflow-hidden">
            {/* background gradient */}
            <svg
                className="absolute -z-10 w-screen -mt-10 md:mt-0 opacity-20 blur-3xl"
                width="1440"
                height="676"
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
                    fill="url(#a)"
                />
                <defs>
                    <radialGradient
                        id="a"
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

            {/* Navbar */}
            <nav className="z-20 flex items-center justify-between w-full py-4 px-6 md:px-10 lg:px-16 backdrop-blur">

                <a href="/" className="flex items-center gap-2">
                    <img
                        src="/logo.svg"
                        alt=""
                        className="h-60 w-auto"
                    />
                </a>


                <div className="hidden  md:flex items-center gap-10 text-lg transition duration-500 cursor-pointer">
                    <a href="#home" className="hover:text-slate-300 transition">
                        Home
                    </a>
                    <a href="#features" className="hover:text-slate-300 transition">
                        Features
                    </a>
                    <a href="#howitworks" className="hover:text-slate-300 transition">
                        How It Works
                    </a>
                    <a href="#contact" className="hover:text-slate-300 transition">
                        Contact
                    </a>
                </div>

                <div className="hidden md:block space-x-3">
                    <Link to='/app?state=register' className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 transition text-white rounded-md cursor-pointer">
                        Get started
                    </Link>
                    <Link to='/app?state=login' className="hover:bg-slate-300/20 transition px-6 py-2 border border-slate-400 rounded-md cursor-pointer">
                        Login
                    </Link>
                </div>
                <button id="open-menu" className="md:hidden active:scale-90 transition cursor-pointer">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M4 5h16" />
                        <path d="M4 12h16" />
                        <path d="M4 19h16" />
                    </svg>
                </button>
            </nav>
            {/* Background Blue Semi Circle (flipped upside down) */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rotate-180 w-[120vw] h-[90vh] rounded-t-full bg-gradient-to-t from-indigo-800 via-indigo-500 to-transparent opacity-15 blur-3xl pointer-events-none"></div>


            {/* Mobile Nav */}
            <div
                id="mobile-navLinks"
                className="fixed inset-0 z-[100] bg-black/60 backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-300 -translate-x-full pointer-events-none"
            >

                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#howitworks">How It Works</a>
                <a href="#contact">Contact</a>
                <button
                    id="close-menu"
                    className="active:ring-3 active:ring-white aspect-square size-10 p-1 items-center justify-center bg-slate-100 hover:bg-slate-200 transition text-black rounded-md flex"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                    </svg>
                </button>
            </div>

            {/* Hero Section */}
            <div className="flex items-center mt-25 gap-2 border border-slate-600 text-gray-50 rounded-full px-4 py-2">
                <div className="size-2.5  rounded-full"></div>
                <span>Build your resume today — it's free!</span>
            </div>

            <h1 className="text-center text-5xl leading-[68px] md:text-6xl md:leading-[70px] mt-4 font-semibold max-w-2xl">
                Create Stunning <span className="text-indigo-400">Resumes</span> in Minutes
            </h1>

            <p className="text-center text-base max-w-lg mt-2">
                Design, customize, and download your professional resume — fast, modern, and AI-powered.
            </p>

            <div className="flex items-center gap-4 mt-8">
                <Link to='/app' className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95 rounded-lg px-7 h-11 cursor-pointer">
                    Get started
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M4.166 10h11.667m0 0L9.999 4.165m5.834 5.833-5.834 5.834"
                            stroke="#fff"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </Link>

                <button className="border border-slate-400 active:scale-95 hover:bg-white/10 transition rounded-lg px-8 h-11">
                    Watch demo
                </button>
            </div>

            <img
                src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/hero-section-showcase-2.png"
                className="w-full rounded-[15px] max-w-4xl mt-16"
                alt="hero section showcase"
            />
        </section>
    );
};

export default Hero;
