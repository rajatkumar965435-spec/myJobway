"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Quote } from "lucide-react";
import Image from "next/image";

export default function FAQ() {

  const [open, setOpen] = useState(0);

  const faqs = [
    {
      question: "How Can I Prepare for an Interview?",
      answer:
        "To prepare for an interview, research the company, understand the job role and responsibilities, and prepare questions to ask the interviewer."
    },

    {
      question: "Hiring Managers and Candidates?",
      answer:
        "Hiring managers select the best candidate for the job."
    },

    {
      question: "Clarifying Recruitment Concepts?",
      answer:
        "Recruitment means finding and hiring new employees."
    },

    {
      question: "Employers look for in candidates?",
      answer:
        "Employers look for skills and communication."
    }
  ];

  return (

    <div className="bg-[#f3f3ea] min-h-screen flex">

      
      <div className="w-1/2 p-12">


        <h1 className="text-6xl font-bold mb-12 leading-tight">
          Frequently Asked <br />
          Questions
        </h1>


        <div className="space-y-5">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl p-6"
            >


              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
              >

                <h2
                  className={`text-2xl font-semibold ${
                    open === index
                      ? "text-green-600"
                      : "text-black"
                  }`}
                >
                  {faq.question}
                </h2>

                {open === index ? (
                  <ChevronUp className="text-green-600" />
                ) : (
                  <ChevronDown />
                )}

              </div>


              {open === index && (
                <p className="mt-5 text-gray-600 leading-8 text-lg">
                  {faq.answer}
                </p>
              )}

            </div>

          ))}

        </div>

      </div>


      <div className="w-1/2 bg-[#184d2d] text-white p-16 relative overflow-hidden">


        <Quote
          size={50}
          className="text-green-500 mb-10"
        />


        <p className="text-4xl leading-tight font-medium">
          Company and was impressed by the personalized approach of their recruitment team. They kept me informed at every stage
        </p>


        <p className="text-4xl mt-10 italic font-light">
          Mark Ruffie
        </p>

        
        <div className="flex items-center gap-4 mt-12">

          <Image
            src="/team-1.jpg"
            alt="profile"
            width={70}
            height={70}
            className="rounded-full"
          />

          <div>
            <h3 className="text-2xl font-bold">
              Franklin Bailey
            </h3>

            <p className="text-gray-300">
              CEO, JobAway
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}