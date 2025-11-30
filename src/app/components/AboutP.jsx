"use client"
import React, { useTransition, useState } from 'react'
import Image from 'next/image'
import TabButton from './TabButton'

let TAB_DATA = [
    {
        title: "Skills",
        id: "skills",
        content: (
            <div className='md:w-[500px] flex flex-wrap gap-2'>
                {['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Tailwind CSS', 'React.js', 'Next.js', 'Redux', 'Firebase', 'MongoDB', 'Express', 'Node.js', 'NestJS', 'Angular', 'TypeScript', 'API', 'System Design', 'Version Control', 'Schema'].map((skill) => (
                    <span key={skill} className='bg-[#181818] border border-[#33353F] hover:border-primary-500 hover:text-white transition-all duration-300 rounded-full py-2 px-4 text-[#ADB7BE] text-sm md:text-base shadow-sm cursor-default hover:scale-105 transform'>
                        {skill}
                    </span>
                ))}
            </div>
        )
    },
    {
        title: "Tools",
        id: "tools",
        content: (
            <div className='md:w-[500px] flex flex-wrap gap-2'>
                {['VS Code', 'Git', 'Github', 'Figma', 'Postman', 'FileZilla', 'PuTTY'].map((tool) => (
                    <span key={tool} className='bg-[#181818] border border-[#33353F] hover:border-primary-500 hover:text-white transition-all duration-300 rounded-full py-2 px-4 text-[#ADB7BE] text-sm md:text-base shadow-sm cursor-default hover:scale-105 transform'>
                        {tool}
                    </span>
                ))}
            </div>
        )
    },
    {
        title: "Certifications",
        id: "certifications",
        content: (
            <ul className='list-disc pl-2'>
                <li>English</li>
                <li>Full Stack Web Development</li>
            </ul>
        )
    }
]

const AboutP = () => {
    let [tab, setTab] = useState("skills");
    let [isPending, startTransition] = useTransition();


    let handelTabChange = (id) => {
        startTransition(() => {
            setTab(id);
        })
    }

    return (
        <section className='text-white' id='about'>
            <div className="lg:grid lg:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap16 sm:py-16 xl:px-16">
                <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
                    <Image 
                        src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1000&auto=format&fit=crop" 
                        alt="coding setup" 
                        className='mx-auto relative rounded-xl shadow-2xl transform group-hover:scale-[1.02] transition duration-500' 
                        width={500} 
                        height={500} 
                    />
                </div>
                <div className="mt-4 lg:mt-0 text-left flex flex-col h-full">
                    <h2 className='text-4xl font-bold text-white mb-4'>About Me</h2>
                    <p className='text-base lg:text-lg'>
                        I am a frontend developer with more than 1 year of experience. From static websites to complex web projects, I can handle them all. I am passionate about transforming my client's visions into websites that truly reflect their brand identity Providing support, maintenance and clear communication throughout the process is one of my greatest strengths. I believe in providing quality code, real-time updates, pixel-perfect design and optimization of websites.
                    </p>
                    <div className="flex flex-row justify-start mt-8">
                        <TabButton selectTab={() => handelTabChange("skills")} active={tab === "skills"}> {""} Skills {""} </TabButton>
                        <TabButton selectTab={() => handelTabChange("tools")} active={tab === "tools"}> {""} Tools {""} </TabButton>
                        <TabButton selectTab={() => handelTabChange("certifications")} active={tab === "certifications"}> {""} Certifications {""} </TabButton>
                    </div>
                    <div className="mt-8">{TAB_DATA.find((t) => t.id === tab).content}</div>
                </div>
            </div>
        </section>
    )
}

export default AboutP