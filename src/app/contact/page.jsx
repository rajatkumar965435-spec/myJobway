"use client";

import React, { useState } from "react";
import Header from "@/Components/header";
import Footer from "@/components/footer";

export default function Contact() {

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      
      
      <Header />

      
      <main className="max-w-4xl mx-auto px-6 py-16 w-full grow flex flex-col justify-center">
        

        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
            Contact Us
          </h1>
          <p className="text-gray-600 text-lg">
            Please fill out the form below to get in touch with us.
          </p>
        </div>


        {isSubmitted ? (
          <div className="bg-white shadow-xl rounded-2xl p-12 text-center max-w-xl mx-auto border border-green-100 animate-fade-in">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Thanks for contacting us!
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our team will contact you soon.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="mt-8 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
            >
              ← Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 space-y-6 max-w-2xl mx-auto w-full border border-gray-100">


            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                required
                placeholder="Enter your name"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>


            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                placeholder="Enter your email"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>


            <div>
              <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                required
                placeholder="Enter your phone number"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>


            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                required
                placeholder="Write your message..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-500 transition"
              ></textarea>
            </div>


            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3.5 rounded-xl text-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-lg shadow-blue-600/20"
            >
              Send Message
            </button>
          </form>
        )}
      </main>


      <Footer />
    </div>
  );
}