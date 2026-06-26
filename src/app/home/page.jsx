import React from "react";
import Image from "next/image";
import { ArrowRight, Users } from "lucide-react";


export default function Homepage() {
  return (
    <div>

      
      <div className="grid md:grid-cols-2 min-h-screen">


        <div
          className="relative bg-cover bg-center flex items-center"
          style={{
            backgroundImage: "url('/job-seeker.jpg')",
          }}
        >

          <div className="absolute inset-0 bg-black/40"></div>


          <div className="relative z-10 px-10 lg:px-20 text-white">

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              I’m Looking for{" "}
              <span className="text-lime-400">
                Job
              </span>
            </h1>

            <p className="text-xl leading-10 max-w-xl mb-10">
              Searching for a job can be both exciting and daunting,
              filled with anticipation and uncertainty.
            </p>

            <button className="bg-white text-black px-10 py-5 rounded-full text-lg font-semibold hover:bg-lime-400 transition">
              Find a Job
            </button>

          </div>
        </div>

        
        <div
          className="relative bg-cover bg-center flex items-center"
          style={{
            backgroundImage: "url('/employer.jpg')",
          }}
        >
          
          <div className="absolute inset-0 bg-black/40"></div>

          
          <div className="relative z-10 px-10 lg:px-20 text-white">

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              I am an{" "}
              <span className="text-lime-400">
                Employer
              </span>
            </h1>

            <p className="text-xl leading-10 max-w-xl mb-10">
              I believe that the key to a successful business lies
              in valuing each team member's unique strengths.
            </p>

            <button className="bg-white text-black px-10 py-5 rounded-full text-lg font-semibold hover:bg-lime-400 transition">
              Hire Talents
            </button>

          </div>
        </div>

      </div>


      <div className="py-20 px-8">

        <div className="text-center mb-16">

          <p className="text-lime-600 font-semibold mb-3">
            INDUSTRIES
          </p>

          <h1 className="text-5xl font-bold">
            Industries Served
          </h1>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          
         <div className="relative overflow-hidden rounded-2xl group">

            <Image
              src="/hotel-image.jpg"
              alt="Hotel Image"
              width={300}
              height={180}
              className="w-full h-40 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <h3 className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
              Hotel
            </h3>

          </div>


          <div className="relative overflow-hidden rounded-2xl group">

            <Image
              src="/hospital-image.jpg"
              alt="Hospital Image"
              width={300}
              height={180}
              className="w-full h-40 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <h3 className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
              Hospitality
            </h3>

          </div>

          
          <div className="relative overflow-hidden rounded-2xl group">

            <Image
              src="/kitchen-image.jpg"
              alt="Kitchen Image"
              width={300}
              height={180}
              className="w-full h-40 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <h3 className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
              Kitchen
            </h3>

          </div>


          <div className="relative overflow-hidden rounded-2xl group">

            <Image
              src="/electrical-image.jpg"
              alt="Electrical Image"
              width={300}
              height={180}
              className="w-full h-40 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <h3 className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold">
              Retail
            </h3>

          </div>

        </div>


        <button className="block mx-auto border border-gray-300 text-gray-700 px-6 py-3 rounded-full text-lg font-semibold hover:bg-green-500 hover:text-white transition mt-10">
          View More
        </button>

      </div>

      <div className="bg-lime-700 py-20 px-8">

        <button className="block mx-auto border border-white text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-black transition-all duration-500 mb-8">
          Why Us
        </button>

  
        <h1 className="text-white text-5xl font-bold text-center mb-16">
          Why People Choose Us
        </h1>

  
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

      
          <div className="bg-white rounded-3xl p-10 group hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">

            <div className="w-24 h-24 rounded-full bg-lime-400 flex items-center justify-center mb-8 group-hover:bg-black transition-all duration-500">

              <Users
                size={45}
                className="group-hover:text-white transition-all duration-500"
              />

            </div>

            <h3 className="text-3xl font-bold mb-6">
              Improve Employee
            </h3>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              Improve employee performance and productivity
              with better job opportunities.
            </p>

            <button className="flex items-center gap-3 text-xl font-bold">

              Learn More

              <ArrowRight className="group-hover:translate-x-2 transition-all duration-500" />

            </button>

          </div>

          <div className="bg-white rounded-3xl p-10 group hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">

            <div className="w-24 h-24 rounded-full bg-lime-400 flex items-center justify-center mb-8 group-hover:bg-black transition-all duration-500">

              <Users
                size={45}
                className="group-hover:text-white transition-all duration-500"
              />

            </div>

            <h3 className="text-3xl font-bold mb-6">
              Stay Compliant
            </h3>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              Educate employers and employees about workplace rules.
            </p>

            <button className="flex items-center gap-3 text-xl font-bold">

              Learn More

              <ArrowRight className="group-hover:translate-x-2 transition-all duration-500" />

            </button>

          </div>

   
          <div className="bg-white rounded-3xl p-10 group hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">

            <div className="w-24 h-24 rounded-full bg-lime-400 flex items-center justify-center mb-8 group-hover:bg-black transition-all duration-500">

              <Users
                size={45}
                className="group-hover:text-white transition-all duration-500"
              />

            </div>

            <h3 className="text-3xl font-bold mb-6">
              Great Support
            </h3>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              Provide excellent customer support for employers and job seekers.
            </p>

            <button className="flex items-center gap-3 text-xl font-bold">

              Learn More

              <ArrowRight className="group-hover:translate-x-2 transition-all duration-500" />

            </button>

          </div>

        </div>

      </div>

        <div className="flex">
        <div className="w-1/2 bg-green-700  items-start p-10 ">

        

          <Image
            src="/chat.png"
            alt="chat Image"
            width={50}
            height={50}
            className="rounded-lg"
          />
          <h3 className="text-3xl text-bold text-white font-bold ml-5 flex">
            Live Chat Support
          </h3>
          <br />
          <br />
            <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-6 m-2 max-w-md">

            <img
              src="/team-3.jpg"
              alt="person"
              className="w-14 h-14 rounded-full object-cover"
            />

            <p className="text-lg italic text-black leading-relaxed">
              I’m available starting next week. I can answer any questions live.
            </p>

          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-6 m-2 max-w-md">

            <img
              src="/team-2.jpg"
              alt="person"
              className="w-14 h-14 rounded-full object-cover"
            />

            <p className="text-lg italic text-black leading-relaxed">
              I’m available starting next week. I can answer any questions live.
            </p>

          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-6 m-2 max-w-md">

            <img
              src="/team-5.jpg"
              alt="person"
              className="w-14 h-14 rounded-full object-cover"
            />

            <p className="text-lg italic text-black leading-relaxed">
              I’m available starting next week. I can answer any questions live.
            </p>

          </div>

        </div>


        <div className="w-1/2 bg-gray-100  items-center  justify-center">
         <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      
      <div className="relative w-105">

        
        <div className="relative w-90 h-90 mx-auto rounded-full border-4 border-white overflow-hidden">
          
          <Image
            src="/boy.jpg"
            alt="boy"
            fill
            className="object-cover"
          />
        </div>



        <div className="absolute top-2 right-0 bg-cyan-400  flex text-black px-4 py-1 rounded-full text-sm font-semibold shadow-md rotate-[-8deg]">
          Assistant
        </div>

        <div className="absolute top-16 -left-6 bg-yellow-300 text-black px-4 py-1 rounded-full text-sm font-semibold shadow-md rotate-[8deg]">
          Finance
        </div>

       

        

        <div className="bg-white rounded-[30px]  shadow-lg px-8 py-6 mt-10 relative z-10 flex justify-between items-center tracking-tighter gap-2">
          
          <div className="text-center">
            <h2 className="text-3xl font-bold">7 yrs</h2>
            <p className="text-gray-500 mt-1">Experience</p>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold">
              4.61<span className="text-yellow-400">★</span>
            </h2>
            <p className="text-gray-500 mt-1">Rating</p>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-500">
              7❤
            </h2>
            <p className="text-gray-500 mt-1">Favorites</p>
          </div>


          <h2 className="text-4xl font-bold">
            Verified Profiles
          </h2>

        </div>
        </div>

      </div>
    </div >
   </div>
   </div>
  )
} 