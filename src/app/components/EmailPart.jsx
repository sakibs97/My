"use client";
import React, { useState } from 'react'
import { FaGithub, FaWhatsapp, FaFacebook } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io5";
import Link from 'next/link';

const EmailPart = () => {

    const [emailSubmitted, setEmailSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            email: e.target.email.value,
            subject: e.target.subject.value,
            message: e.target.message.value,
        };
        const JSONdata = JSON.stringify(data);
        const endpoint = "/api/send";

        // Form the request for sending data to the server.
        const options = {
            // The method is POST because we are sending data.
            method: "POST",
            // Tell the server we're sending JSON.
            headers: {
                "Content-Type": "application/json",
            },
            // Body of the request is the JSON data we created above.
            body: JSONdata,
        };

        const response = await fetch(endpoint, options);
        const resData = await response.json();

        if (response.status === 200) {
            console.log("Message sent.", resData);
            setEmailSubmitted(true);
        }
    };

    return (
        <section
            id="contact"
            className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-4 relative"
        >
            <div className="bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900 to-transparent rounded-full h-72 w-72 z-0 blur-lg absolute top-3/4 -left-4 transform -translate-x-1/2 -translate-1/2"></div>
            <div className="z-10">
                <h5 className="text-xl font-bold text-white my-2 animate-bounce">
                    Let&apos;s Connect
                </h5>
                <p className="text-[#ADB7BE] mb-4 max-w-md">
                    {" "}
                    I&apos;m currently looking for new opportunities, my inbox is always
                    open. Whether you have a question or just want to say hi, I&apos;ll
                    try my best to get back to you!
                </p>
                <div className="socials flex flex-row gap-2">
                    <Link href="https://github.com/sakibs97" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform duration-300">
                        <FaGithub className='h-10 w-10 text-[#ADB7BE]  cursor-pointer hover:text-white transition-colors' />
                    </Link>
                    <Link href="https://www.linkedin.com/in/sakibs97/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform duration-300">
                        <IoLogoLinkedin className='h-10 w-10 text-[#ADB7BE]  cursor-pointer hover:text-white transition-colors' />
                    </Link>
                    <Link href="https://wa.me/8801751051197" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform duration-300">
                        <FaWhatsapp className='h-10 w-10 text-[#ADB7BE]  cursor-pointer hover:text-white transition-colors' />
                    </Link>
                    <Link href="https://www.facebook.com/sakibs978/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform duration-300">
                        <FaFacebook className='h-10 w-10 text-[#ADB7BE]  cursor-pointer hover:text-white transition-colors' />
                    </Link>
                </div>
            </div>
            <div className="bg-[#18191E] bg-opacity-50 backdrop-filter backdrop-blur-lg p-8 rounded-xl border border-[#33353F] shadow-xl">
                {emailSubmitted ? (
                    <p className="text-green-500 text-sm mt-2">
                        Email sent successfully!
                    </p>
                ) : (
                    <form className="flex flex-col" onSubmit={handleSubmit}>
                        <div className="mb-6">
                            <label
                                htmlFor="email"
                                className="text-white block mb-2 text-sm font-medium"
                            >
                                Your email
                            </label>
                            <input
                                name="email"
                                type="email"
                                id="email"
                                required
                                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-300"
                                placeholder="youremail@google.com"
                            />
                        </div>
                        <div className="mb-6">
                            <label
                                htmlFor="subject"
                                className="text-white block text-sm mb-2 font-medium"
                            >
                                Subject
                            </label>
                            <input
                                name="subject"
                                type="text"
                                id="subject"
                                required
                                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-300"
                                placeholder="Just saying hi"
                            />
                        </div>
                        <div className="mb-6">
                            <label
                                htmlFor="message"
                                className="text-white block text-sm mb-2 font-medium"
                            >
                                Message
                            </label>
                            <textarea
                                name="message"
                                id="message"
                                rows="4"
                                className="bg-[#18191E] z-10 border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-300"
                                placeholder="Let's talk about..."
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-gradient-to-br from-primary-500 to-secondary-500 z-10 hover:scale-105 transition-transform duration-300 text-white font-medium py-2.5 px-5 rounded-lg w-full shadow-lg"
                        >
                            Send Message
                        </button>
                    </form>
                )}
            </div>
        </section>
    )
}

export default EmailPart