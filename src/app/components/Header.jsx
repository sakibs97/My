"use client"
import React from 'react'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import Link from 'next/link';


const Header = () => {
    return (
        <section className='lg:pt-16' id='header'>
            <div className="grid grid-cols-1 sm:grid-cols-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="col-span-8 place-self-center text-center sm:text-left justify-self-start h-[400px] md:h-[590px]">
                    <h1 className='text-white mb-4 text-4xl sm:text-5xl lg:text-8xl lg:leading-normal font-extrabold'>
                        <span className='text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-600'>Hello, I`m {""}</span>
                        <br></br>
                        <TypeAnimation
                            sequence={[
                                'Sakib Hossain',
                                1000,
                                'Web Developer',
                                1000,
                                'Front End Web Developer',
                                1000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                        />
                    </h1>
                    <p className='text-[#ADB7BE] text-base sm:text-lg lg:text-xl mb-6'>
                        I design and code beautifully simple things, and I love what I do.
                    </p>
                    <div className="">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className='px-6 py-3 w-full sm:w-fit rounded-full mr-4 bg-gradient-to-br from-blue-500 via-primary-500 to-secondary-500 text-white font-semibold shadow-lg'
                        >
                            Hire Me
                        </motion.button>
                        <Link href='Sakib-Hossain.pdf' target="_blank" rel="noopener noreferrer">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className='px-1 py-1 w-full sm:w-fit rounded-full bg-gradient-to-br from-blue-500 via-primary-500 to-secondary-500 text-white mt-3'
                            >
                                <span className='block bg-[#121212] rounded-full px-5 py-2 hover:bg-slate-800 transition-colors'>Download CV</span>
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="col-span-4 place-self-center mt-4 lg:mt-0 relative"
                >
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="rounded-full bg-[#181818] w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] relative z-10"
                    >
                        <Image src="/images/hero-image.png" alt='hero-image'
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 rounded-full w-[220px] h-[220px] lg:w-[350px] lg:h-[350px]"
                            width={300} height={300} />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Header