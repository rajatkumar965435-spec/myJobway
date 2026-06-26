"use client";

import Image from 'next/image';
import React from 'react';
import Header from "@/Components/header";
import Footer from "@/components/footer";

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      image: "/team-1.jpg",
      name: "Ashitaka Dai",
      role: "Art Director",
      text: "I was deeply impressed by the personalized approach of their recruitment team. They kept me informed at every stage and ensured that I had all the information needed throughout the process."
    },
    {
      id: 2,
      image: "/team-2.jpg",
      name: "Sarah Jenkins",
      role: "Lead Creative",
      text: "Navigating job boards can be overwhelming, but this platform streamlined everything perfectly. The support I received was unparalleled and tailored exactly to my career goals."
    },
    {
      id: 3,
      image: "/team-3.jpg",
      name: "Evan Clement",
      role: "Manager, Cybertech",
      text: "I had a fantastic experience throughout the recruitment process with Jobaway team. The communication was clear, and the interview process was well-organized."
    },
    {
      id: 4,
      image: "/team-4.jpg",
      name: "Manish Oberoy",
      role: "Director",
      text: "The quality of candidates we've received has significantly improved, and our time-to-hire has reduced dramatically. It's a must-have tool for any modern company."
    },
    {
      id: 5,
      image: "/team-5.jpg",
      name: "Diarmuid Eoin",
      role: "Art Director",
      text: "The targeted advertising options and comprehensive candidate profiles have allowed us to seamlessly connect with highly qualified professionals."
    },
    {
      id: 6,
      image: "/team-6.jpg",
      name: "Manish Kumar",
      role: "Operations Director",
      text: "We’ve seen a significant increase in the quality of applicants since using this recruitment site. The detailed profiles and easy-to-use dashboard make management seamless."
    }
  ];

  const clientLogos = [
    { src: "/clients-1 - Copy.png", alt: "Client Logo 1" },
    { src: "/clients-2 - Copy.png", alt: "Client Logo 2" },
    { src: "/clients-3 - Copy.png", alt: "Client Logo 3" },
    { src: "/clients-4 - Copy.png", alt: "Client Logo 4" },
    { src: "/clients-5 - Copy.png", alt: "Client Logo 5" }
  ];

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">
      <Header />
      
      
      <section className="bg-gradient-to-b from-green-900 to-green-800 text-center py-16 px-4">
        <span className="text-green-400 font-semibold tracking-widest text-xs uppercase block mb-3">
          Testimonials
        </span>
        <h1 className="text-white text-3xl md:text-4xl font-extrabold max-w-2xl mx-auto leading-tight">
          Words From Our Partners
        </h1>
      </section>

      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="rounded-full object-cover border-2 border-orange-500"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{review.name}</h3>
                    <p className="text-orange-500 text-sm font-medium">{review.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed italic">
                  “{review.text}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

  
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-10 tracking-tight">
            Trusted by next-gen industry leaders
          </h2>
          
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-70">
            {clientLogos.map((logo, index) => (
              <div 
                key={index} 
                className="transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-105"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={130}
                  height={60}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}