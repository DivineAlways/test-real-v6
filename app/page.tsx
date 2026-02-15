'use client';

import React from 'react';
import { motion } from 'framer-motion';

const TechLandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold glow">Innovate Your Future</h1>
        <p className="mt-4 text-lg">Join us in revolutionizing technology with our cutting-edge solutions.</p>
      </header>

      <motion.div 
        className="relative w-full max-w-4xl p-8 bg-gray-800 rounded-lg shadow-lg glow"
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-semibold text-center mb-6">Our Services</h2>
        <ul className="space-y-6">
          <li className="p-4 bg-gray-700 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-bold">AI Solutions</h3>
            <p className="mt-2">Leverage the power of artificial intelligence to streamline your processes.</p>
          </li>
          <li className="p-4 bg-gray-700 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-bold">Cloud Computing</h3>
            <p className="mt-2">Flexible and scalable cloud solutions tailored to your business needs.</p>
          </li>
          <li className="p-4 bg-gray-700 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-bold">Blockchain Technology</h3>
            <p className="mt-2">Secure and transparent solutions built on blockchain technology.</p>
          </li>
        </ul>
      </motion.div>

      <footer className="mt-12">
        <motion.button 
          className="px-6 py-3 text-lg font-semibold text-gray-900 bg-blue-500 rounded-full hover:bg-blue-600 transition duration-300 glow"
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.button>
      </footer>

      <style jsx>{`
        .glow {
          text-shadow: 0 0 5px rgba(0, 255, 255, 0.8), 0 0 10px rgba(0, 255, 255, 0.6);
        }
      `}</style>
    </div>
  );
};

export default TechLandingPage;