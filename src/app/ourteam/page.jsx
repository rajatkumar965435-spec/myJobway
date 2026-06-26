    import React from 'react'
    import Image from 'next/image';
    import Footer from "@/components/footer";
    import Header from "@/components/header";
    import FAQSection from '@/components/faq';
    export default function OurTeam() {
    return (
        <div>

        <Header />

        <div className="text-center mt-10">
            <h1 className="text-3xl font-bold">
            This is Our Team Page
            </h1>

            <h2 className="text-xl mt-2 mb-10">
            Meet the Team Members
            </h2>
        </div>

    
        <div className="flex flex-wrap justify-center gap-10 px-10">

            
            <div className="text-center w-[200px]">

            <Image
                src="/team-1.jpg"
                alt="Team Image"
                width={200}
                height={200}
                className="rounded-lg"
            />

            <p className="font-bold mt-3">Manish</p>
            <p>Founder</p>

            </div>

        
            <div className="text-center w-[200px]">

            <Image
                src="/team-2.jpg"
                alt="Team Image"
                width={200}
                height={200}
                className="rounded-lg"
            />

            <p className="font-bold mt-3">
                Leonard Barnes
            </p>

            <p>Lead Engineer</p>

            </div>

    
            <div className="text-center w-[200px]">

            <Image
                src="/team-3.jpg"
                alt="Team Image"
                width={200}
                height={200}
                className="rounded-lg"
            />

            <p className="font-bold mt-3">
                Tam Oliver
            </p>

            <p>Software Engineer</p>

            </div>

            
            <div className="text-center w-[200px]">

            <Image
                src="/team-4.jpg"
                alt="Team Image"
                width={250}
                height={250}
                className="rounded-lg"
            />

            <p className="font-bold mt-3">
                Franklin Bailey
            </p>

            <p>Art Director</p>

            </div>
            <FAQSection/>

        </div>
     
        <Footer />

        </div>
    )
    }