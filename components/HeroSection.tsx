"use client";

import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";
import Spline from "@splinetool/react-spline";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

/**
 * HeroSection Component
 * ---------------------
 * This component represents the main hero section of the landing page.
 * It uses Framer Motion for animations, Tailwind CSS for styling,
 * and Spline for an interactive 3D model visualization.
 */

const HeroSection = () => {
  return (
    <div className="flex flex-col h-screen w-full">
      {/* Main container with animation on load */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="flex flex-col lg:flex-row items-center justify-center px-20 mt-40 w-full z-[20] h-screen"
      >
        {/* ---------- LEFT CONTENT (TEXT + BUTTON) ---------- */}
        <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
          {/* Small welcome banner */}
          <motion.div
            variants={slideInFromTop}
            className="Welcome-box py-[8px] px-[20px] border border-[#9a7cf48b] opacity-[0.9] flex items-center gap-2 w-fit rounded-lg"
          >
            <SparklesIcon className="text-[#b49bff] h-5 w-5" />
            <h1 className="Welcome-text text-[15px] text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Discover, Buy, and Sell
            </h1>
          </motion.div>

          {/* Main heading */}
          <motion.div
            variants={slideInFromLeft(0.5)}
            className="flex flex-col gap-6 mt-6 text-6xl font-bold text-white max-w-[600px]"
          >
            <span>
              Buy Once, Download
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                {" "}Anytime,{" "}
              </span>
              Keep forever
            </span>
          </motion.div>

          {/* Description paragraph */}
          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-lg text-gray-400 my-5 max-w-[600px]"
          >
            Your one-stop digital platform for 3D models and digital creations.
            Join our community of creators and collectors today.
          </motion.p>

          {/* Call-to-action button */}
          <motion.button
            variants={slideInFromLeft(1)}
            className="w-fit py-2 px-20 text-white cursor-pointer border-1 rounded-full bg-white/5 backdrop-blur-lg border-white/20 hover:bg-white/10 transition-all duration-300"
          >
            <Link href="/product">Explore all products</Link>
          </motion.button>
        </div>

        {/* ---------- RIGHT CONTENT (3D SPLINE MODEL) ---------- */}
        <motion.div
          variants={slideInFromRight(0.8)}
          className="w-full h-full flex justify-center items-center"
        >
          {/* Spline 3D Scene */}
          <Spline scene="https://prod.spline.design/hBWa7m1PmL11zc60/scene.splinecode" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
