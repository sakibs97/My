import React from 'react'
import { FaCode, FaEye } from "react-icons/fa";
import Link from 'next/link';


const ProjectCard = ({ imgUrl, title, description, gitUrl, PreviewUrl }) => {
    return (
        <div className="group/card transform hover:-translate-y-2 transition-all duration-300">
            <div style={{ background: `url(${imgUrl})`, backgroundSize: "cover" }}
                className="h-52 md:h-72 rounded-t-xl relative group ">
                <div className="overlay items-center justify-center absolute top-0 left-0 w-full h-full bg-[#181818] bg-opacity-0 hidden group-hover:flex group-hover:bg-opacity-80 transition-all duration-500 backdrop-blur-sm">
                    <Link href={gitUrl} className='h-14 w-14 mr-2 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link hover:bg-white/10'>
                        <FaCode className='h-10 w-10 text-[#ADB7BE]  cursor-pointer absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover/link:text-white' />
                    </Link>
                    <Link href={PreviewUrl} className='h-14 w-14 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link hover:bg-white/10'>
                        <FaEye className='h-10 w-10 text-[#ADB7BE]  cursor-pointer absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover/link:text-white' />
                    </Link>
                </div>
            </div>
            <div className="text-white rounded-b-xl bg-[#181818] py-6 px-4 shadow-lg border-x border-b border-[#33353F]">
                <h5 className='text-xl font-semibold mb-2 group-hover/card:text-primary-500 transition-colors'>{title}</h5>
                <p className='text-[#ADB7BE] line-clamp-3 mb-4'>{description}</p>
                <div className="flex items-center justify-between md:hidden">
                    <Link href={gitUrl} className='flex items-center gap-2 text-sm font-medium text-[#ADB7BE] hover:text-white transition-colors'>
                        <FaCode size={16} /> Code
                    </Link>
                    <Link href={PreviewUrl} className='flex items-center gap-2 text-sm font-medium text-[#ADB7BE] hover:text-white transition-colors'>
                        <FaEye size={16} /> Live Preview
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default ProjectCard