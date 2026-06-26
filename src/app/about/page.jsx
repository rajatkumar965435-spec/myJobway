"use client";
import Header from "@/components/header";
import Footer from "@/components/footer";

import React, { useState } from "react";
import {
  Quote,
  Users,
  ShieldCheck,
  Medal,
  ThumbsUp,
  Star,
  Target,
  Heart,
  Zap,
  ArrowRight,
  Plus,
  Minus,
} from "lucide-react";

import Image from "next/image";

export default function About() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      question: "How Can I Prepare for an Interview?",
      answer:
        "Research the company thoroughly, understand the role requirements, and practise both behavioural and technical questions. We offer personalised coaching sessions so you walk in confident and well-prepared.",
    },
    {
      question: "What Do Hiring Managers Look For?",
      answer:
        "Beyond technical skills, hiring managers prioritise communication clarity, cultural fit, and problem-solving approach. They want to see how you think under pressure and whether you'll integrate well with their team.",
    },
    {
      question: "What Is Recruitment?",
      answer:
        "Recruitment is the strategic process of sourcing, screening, and placing the right candidates into the right roles. Our network gives you access to opportunities that never get publicly listed.",
    },
    {
      question: "Why Choose Our Agency?",
      answer:
        "We combine deep industry knowledge with a genuinely human approach. Every placement is treated as a long-term relationship — not a transaction — resulting in better outcomes for both candidates and companies.",
    },
  ];

  const stats = [
    { number: "500+", label: "Companies Served" },
    { number: "12K+", label: "Candidates Placed" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "8 yrs", label: "Industry Experience" },
  ];

  const cards = [
    { icon: Users,      title: "Happy Clients",  count: "500+" },
    { icon: ShieldCheck,title: "Trusted Agency",  count: "#1 Rated" },
    { icon: Medal,      title: "Best Services",   count: "Award Winning" },
    { icon: ThumbsUp,   title: "Top Rated",       count: "98% Score" },
  ];

  const values = [
    {
      icon: Target,
      title: "Precision Matching",
      description:
        "We don't spray and pray. Every introduction is deliberate, researched, and genuinely relevant to both sides.",
    },
    {
      icon: Heart,
      title: "People First",
      description:
        "Candidates are not commodities. We invest in their journey — not just their placement — because careers are long.",
    },
    {
      icon: Zap,
      title: "Move Fast",
      description:
        "The best candidates move quickly. Our streamlined process cuts average time-to-hire by 40% without cutting corners.",
    },
  ];

  return (
    
    <div className="bg-[#f3f3ea] min-h-screen">
      <Header />

     
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">


          <div>
            <p className="text-green-700 font-semibold tracking-widest text-xs mb-5 uppercase">
              About Us
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-6 text-[#111a15]">
              The Most Loved <br />
              Recruitment <br />
              Agency
            </h1>

            <p className="text-gray-500 text-lg leading-8 mb-10 max-w-md">
              We help companies find talented people and help
              candidates build successful careers — with clarity,
              speed, and genuine care.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {cards.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group cursor-default"
                  >
                    <Icon
                      className="text-green-600 mb-3 group-hover:scale-110 transition-transform duration-200"
                      size={28}
                    />
                    <p className="text-2xl font-bold text-[#111a15] mb-0.5">
                      {item.count}
                    </p>
                    <p className="text-sm text-gray-400 font-medium">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        
          <div className="relative">
      
            <div className="absolute -bottom-3 -right-3 w-full h-full bg-[#184d2d] rounded-3xl opacity-10 z-0" />

            <Image
              src="/team-1.jpg"
              alt="Our team at work"
              width={600}
              height={700}
              className="rounded-3xl object-cover w-full relative z-10 shadow-xl"
            />

            
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl px-4 py-3 shadow-lg z-20 flex items-center gap-3">
              <div className="bg-green-50 rounded-xl p-2">
                <Star className="text-green-600" size={18} fill="currentColor" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#111a15] leading-tight">
                  Top Rated Agency
                </p>
                <p className="text-xs text-gray-400">
                  4.9 / 5.0 · 2,400 reviews
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>


      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-[#184d2d] rounded-3xl px-10 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </p>
                <p className="text-green-300 text-xs font-semibold tracking-widest uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-green-700 font-semibold tracking-widest text-xs mb-4 uppercase">
          Our Principles
        </p>

        <h2 className="text-4xl font-bold text-[#111a15] mb-12 leading-tight">
          What We Stand For
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 hover:shadow-md transition-all duration-300"
              >
                <div className="bg-green-50 rounded-xl w-12 h-12 flex items-center justify-center mb-5">
                  <Icon className="text-green-600" size={22} />
                </div>
                <h3 className="text-xl font-bold text-[#111a15] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-400 leading-7 text-sm">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">

       
          <div>
            <p className="text-green-700 font-semibold tracking-widest text-xs mb-4 uppercase">
              FAQ
            </p>

            <h2 className="text-4xl font-bold text-[#111a15] mb-10 leading-tight">
              Questions People <br />
              Actually Ask
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden"
                >

                  <button
                    aria-expanded={open === index}
                    className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 rounded-2xl"
                    onClick={() =>
                      setOpen(open === index ? null : index)
                    }
                  >
                    <span
                      className={`text-[17px] font-semibold pr-4 ${
                        open === index
                          ? "text-green-700"
                          : "text-[#111a15]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
                        open === index
                          ? "bg-green-600 text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {open === index ? (
                        <Minus size={15} />
                      ) : (
                        <Plus size={15} />
                      )}
                    </span>
                  </button>


                  {open === index && (
                    <div className="px-6 pb-6 pt-0">
                      <div className="w-full h-px bg-gray-100 mb-5" />
                      <p className="text-gray-500 leading-8 text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>


          <div className="flex flex-col gap-5">


            <div className="bg-[#184d2d] text-white p-10 rounded-3xl flex-1">
              {/* Stars */}
              <div className="flex gap-1 mb-7">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    className="text-yellow-400"
                    fill="currentColor"
                  />
                ))}
              </div>

              <Quote
                size={40}
                className="text-green-500 mb-6 opacity-50"
              />

              <p className="text-[1.35rem] leading-relaxed font-medium text-green-50">
                JobAway found me a role I didn't even know existed.
                Three months in, it's the best career move I've made.
              </p>

              <div className="flex items-center gap-4 mt-10 pt-6 border-t border-green-800">
                <Image
                  src="/team-1.jpg"
                  alt="Franklin Bailey"
                  width={52}
                  height={52}
                  className="rounded-full object-cover ring-2 ring-green-500"
                />
                <div>
                  <h3 className="text-lg font-bold">Franklin Bailey</h3>
                  <p className="text-green-400 text-sm">CEO, JobAway</p>
                </div>
              </div>
            </div>


            <div className="bg-white rounded-3xl p-7 flex items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-[#111a15] mb-1">
                  Ready to get started?
                </h3>
                <p className="text-gray-400 text-sm">
                  Talk to our team today — no commitment required.
                </p>
              </div>
              <button className="flex-shrink-0 bg-[#184d2d] text-white rounded-xl px-5 py-3 flex items-center gap-2 hover:bg-[#1f6338] active:scale-95 transition-all text-sm font-semibold">
                Get in touch
                <ArrowRight size={15} />
              </button>
            </div>

          </div>

        </div>
      </section>
      <Footer />
    </div> 
  );
}