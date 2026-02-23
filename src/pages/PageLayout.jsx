import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import StarBackground from "../components/StarBackground";
import ThemeToggle from "../components/ThemeToggle";
export default function PageLayout() {
        return (
                <>
                        <div className="min-h-screen flex flex-col mx-auto overflow-x-hidden bg-background text-color">
                                {/* Theme Toggle */}
                                <ThemeToggle />
                                {/* Background Effects */}
                                <StarBackground />
                                {/* Navbar */}
                                <Navbar />
                                {/* Main content */}
                                <main>
                                        <Outlet />
                                </main>
                        </div>
                        {/* Footer */}
                        <Footer />
                </>
        );
}
