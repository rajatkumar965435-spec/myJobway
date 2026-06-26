import React from 'react';
import Header from "@/Components/header";
import Footer from "@/components/footer";

export default function JobDetails() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">
      <Header />

      
      <section className="bg-white border-b border-gray-200 py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
          Software Engineer
        </h1>
        <p className="text-gray-500 mt-2 text-lg font-medium">Engineering & Product Team</p>
      </section>

      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          
          <div className="lg:col-span-2 space-y-10">
            
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
                Job Description
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                A Software Engineer is a professional who applies engineering
                principles to the design, development, maintenance, testing,
                and evaluation of software and systems that make computers
                or devices function effectively.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                Software Engineers are proficient in various programming
                languages and tools, and they continuously update their
                skills to keep pace with the ever-evolving technology landscape.
              </p>
            </div>

          
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
                Key Responsibilities
              </h2>
              <ul className="list-disc pl-6 space-y-3 text-gray-600 text-lg">
                <li>Collaborate with stakeholders to understand structural core requirements.</li>
                <li>Design the overall architecture and structure of scalable software systems.</li>
                <li>Choose appropriate, cutting-edge technologies and frameworks to meet business scales.</li>
                <li>Review code written by peers to ensure high quality and strict adherence to design standards.</li>
              </ul>
            </div>

            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
                Perks & Advantages
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                A Software Engineer career provides excellent growth
                opportunities, high salary potential, and the ability
                to work on innovative technologies. It also offers
                flexibility, deep analytical problem-solving experiences, and continuous
                learning environments in a fast-growing industry.
              </p>
            </div>
          </div>

      
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
            <h3 className="font-bold text-xl text-gray-900 border-b pb-3">
              Job Overview
            </h3>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Location</span>
                <p className="text-gray-800 font-medium">San Francisco, California</p>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Website</span>
                <a href="http://www.example.com" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline break-all font-medium">
                  http://www.example.com
                </a>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Salary Range</span>
                <p className="text-green-600 font-bold text-lg">₹50,000 - ₹80,000 / Month</p>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Experience Required</span>
                <p className="text-gray-800 font-medium">2+ Years</p>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Job Type</span>
                <span className="inline-block bg-orange-100 text-orange-700 font-semibold px-3 py-1 rounded-full text-xs mt-1">
                  Full Time
                </span>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Apply Within</span>
                <p className="text-red-500 font-medium">25th March, 2025</p>
              </div>
            </div>

        
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3">
              <h4 className="font-bold text-sm text-gray-700 uppercase tracking-wider">Candidate Requirements</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-400 block text-xs">Age</span>
                  <p className="text-gray-800 font-medium">21+</p>
                </div>
                <div>
                  <span className="text-gray-400 block text-xs">Gender</span>
                  <p className="text-gray-800 font-medium">Open (M/F)</p>
                </div>
                <div className="col-span-2 pt-1">
                  <span className="text-gray-400 block text-xs">Education</span>
                  <p className="text-gray-800 font-medium">CSE Degree / Equivalent</p>
                </div>
              </div>
            </div>

            
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl transition duration-200 shadow-md shadow-orange-500/20 tracking-wide mt-4">
              Apply For This Job
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}