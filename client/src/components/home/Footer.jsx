import React from 'react'

function Footer() {
    return (
        <>
            <footer className="flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-20 py-16 px-6 md:px-16 lg:px-24 xl:px-32 text-[13px] text-gray-500 bg-gradient-to-b from-[#00000b] to-[#0a0a15]">
                <div className="flex flex-wrap items-start gap-10 md:gap-[60px] xl:gap-[140px]">
                    {/* Logo */}
                    <a href="/" className="flex items-center">
                        <img
                            src="/search.png"
                            alt="ResumeGen Logo"
                            className="w-10 h-10 object-contain"
                        />
                        <span className="ml-2 text-slate-100 font-semibold text-lg">Resume.X</span>
                    </a>

                    {/* Product Section */}
                    <div>
                        <p className="text-slate-100 font-semibold">Product</p>
                        <ul className="mt-2 space-y-2">
                            <li><a href="/" className="hover:text-indigo-600 transition">Home</a></li>
                            <li><a href="/templates" className="hover:text-indigo-600 transition">Templates</a></li>
                            <li><a href="/builder" className="hover:text-indigo-600 transition">Resume Builder</a></li>
                            <li><a href="/ai-assistant" className="hover:text-indigo-600 transition">AI Assistant</a></li>
                        </ul>
                    </div>

                    {/* Resources Section */}
                    <div>
                        <p className="text-slate-100 font-semibold">Resources</p>
                        <ul className="mt-2 space-y-2">
                            <li><a href="/blog" className="hover:text-indigo-600 transition">Career Blog</a></li>
                            <li><a href="/guides" className="hover:text-indigo-600 transition">Resume Guides</a></li>
                            <li><a href="/faq" className="hover:text-indigo-600 transition">FAQ</a></li>
                            <li><a href="/contact" className="hover:text-indigo-600 transition">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Legal Section */}
                    <div>
                        <p className="text-slate-100 font-semibold">Legal</p>
                        <ul className="mt-2 space-y-2">
                            <li><a href="/privacy" className="hover:text-indigo-600 transition">Privacy Policy</a></li>
                            <li><a href="/terms" className="hover:text-indigo-600 transition">Terms of Service</a></li>
                            <li><a href="/cookies" className="hover:text-indigo-600 transition">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex flex-col max-md:items-center max-md:text-center gap-2 items-end">
                    <p className="max-w-60 text-slate-400">
                        Build stunning, job-winning resumes in minutes with AI.
                    </p>

                    <div className="flex items-center gap-4 mt-3">
                        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                                className="lucide lucide-linkedin size-5 hover:text-indigo-500" aria-hidden="true">
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                <rect width="4" height="12" x="2" y="9"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                            </svg>
                        </a>

                        <a href="https://x.com" target="_blank" rel="noreferrer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                                className="lucide lucide-twitter size-5 hover:text-indigo-500" aria-hidden="true">
                                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 
                                2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 
                                5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 
                                3-1.2 3-1.2z"></path>
                            </svg>
                        </a>

                        <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                                className="lucide lucide-youtube size-6 hover:text-indigo-500" aria-hidden="true">
                                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 
                                2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0 
                                A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 
                                2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0 
                                A2 2 0 0 1 2.5 17"></path>
                                <path d="m10 15 5-3-5-3z"></path>
                            </svg>
                        </a>
                    </div>

                    <p className="mt-3 text-center text-gray-400">
                        © 2025 ResumeGen. All rights reserved.
                    </p>
                </div>
            </footer>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
        </>
    )
}

export default Footer
