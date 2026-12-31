"use client";

import { useState } from "react";
import Link from "next/link";
import { NavList } from "./navigation/nav-list";
import { Menu, X } from "lucide-react";
import { ResumeButton } from "./buttons";

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <aside className="sticky top-0 z-50 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-700/20 px-4 mb-8">
            <div className="max-w-7xl mx-auto">
                <nav className="flex items-center justify-between py-4">
                    <Link
                        href="/"
                        onClick={() => setIsMenuOpen(false)}
                        className="font-semibold text-lg text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-ring"
                    >
                        Jeffrey Barron
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        <NavList />

                        {/* Resume Download Button */}
                        <ResumeButton
                            size="default"
                            className="shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    >
                        {isMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </nav>

                {/* Mobile Navigation Menu */}
                {isMenuOpen && (
                    <div id="mobile-menu" className="md:hidden border-t border-gray-200 dark:border-gray-700 py-4">
                        <div className="flex flex-col space-y-2">
                            <NavList onNavigate={() => setIsMenuOpen(false)} />

                            <div onClick={() => setIsMenuOpen(false)}>
                                <ResumeButton
                                    size="lg"
                                    className="mt-4 w-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                >
                                    Download Resume
                                </ResumeButton>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </aside>
    );
}
