/* eslint-disable react/no-unescaped-entities */
import myphoto from './assets/myphoto.jpg'
import hospital from './assets/hospital.png'
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJsSquare } from "react-icons/fa";
import { GrReactjs } from "react-icons/gr";
import { FaHeart, FaComment } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaFigma } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";
import { useRef } from 'react';
import emailjs from '@emailjs/browser';

const projects = [
  {
    title: 'Local Hospital',
    description: 'With just a few clicks, you can schedule appointments, communicate directly with your doctor, and access important medical information. Whether you need a routine checkup or have a specific health concern, our platform simplifies the process, ensuring you get the care you need promptly and conveniently.',
    image: hospital,
    link: 'https://tranquil-tanuki-506aa8.netlify.app/ ',
  },
  {
    title: 'Eco-City',
    description: 'In an eco-city, energy is often generated through renewable sources like solar, wind, and geothermal. Buildings are constructed with eco-friendly materials and are designed to be energy-efficient, utilizing natural light, green roofs, and rainwater harvesting systems.',
    image: 'https://skipper.org/cdn/shop/articles/eco_friendly_120cd6de-0473-47d2-bbf4-45f526c82391.png?v=1659684410',
    link: 'https://luxury-dango-fcc475.netlify.app/indexs ',
  },
  {
    title: 'Evos',
    description: 'Over the course of 15 years, the company has grown from a small eatery at a bus stop into a modern, extensive network, which today includes more than 65 restaurants throughout Uzbekistan, its own fastest delivery service, a modern IT infrastructure and more than 3,000 employees.',
    image: 'https://resto.uz/data/resto/49/4810/evos-4642.jpg',
    link: 'https://inquisitive-peony-e82ba0.netlify.app/',
  },
];


const blogPosts = [
  {
    title: 'Consectetur Adipisicing Elit',
    author: 'Admin',
    likes: 234,
    comments: 123,
    description: '"Welcome to our blog – a space where ideas come to life!',
    fullDescription: 'Necessitatibus nihil impedit! Ex nisi eveniet, dolor aliquid consequatur repudiandae...',
    additionalText: 'Magnam in repellat enim harum omnis aperiam! Explicabo illo, commodi, dolor blanditiis...',
    image: 'https://images.pexels.com/photos/238118/pexels-photo-238118.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    title: 'Explicabo illo',
    author: 'Admin',
    likes: 456,
    comments: 203,
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet nesciunt qui sit velit delectus voluptates...',
    fullDescription: 'Necessitatibus nihil impedit! Ex nisi eveniet, dolor aliquid consequatur repudiandae...',
    additionalText: 'Magnam in repellat enim harum omnis aperiam! Explicabo illo, commodi, dolor blanditiis...',
    image: 'https://images.pexels.com/photos/17036354/pexels-photo-17036354/free-photo-of-apple.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    title: 'Explicabo illo',
    author: 'Admin',
    likes: 306,
    comments: 113,
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet nesciunt qui sit velit delectus voluptates...',
    fullDescription: 'Necessitatibus nihil impedit! Ex nisi eveniet, dolor aliquid consequatur repudiandae...',
    additionalText: 'Magnam in repellat enim harum omnis aperiam! Explicabo illo, commodi, dolor blanditiis...',
    image: 'https://images.pexels.com/photos/6889217/pexels-photo-6889217.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
];



const Home = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_naejbr1', 'template_4po6m0i', form.current, {
        publicKey: 'ZIywmIyu3WLO95VOS',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  return (
    <>
      <div className="flex flex-col mt-20 md:flex-row items-center justify-center m-5 space-y-6 md:space-x-6 md:space-y-0">
        <div className="transform transition duration-500 hover:scale-105 hover:rotate-3 shadow-lg rounded-full overflow-hidden">
          <img src={myphoto} alt="myphoto" className="w-[250px] h-[250px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] object-cover" />
        </div>
        <div className="flex flex-col w-full max-w-xs md:max-w-[350px] gap-4 items-center md:items-start">
          <button className="w-full md:w-[300px] font-semibold text-xl md:text-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-3 py-3 rounded-lg text-white shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-xl hover:from-blue-500 hover:via-green-500 hover:to-yellow-500">
            Saidazizxon, Frontend Developer
          </button>
          <button className="w-full md:w-[300px] font-medium text-base md:text-lg bg-yellow-500 px-3 py-2 rounded-lg text-black shadow-lg transform transition duration-500 hover:bg-yellow-400 hover:-translate-y-1 hover:shadow-xl">
            saidazizsaidnabiev209@gmail.com
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center gap-10 p-5 mt-20" id="about">
        <div className="w-full md:w-[60%] lg:w-[50%]">
          <h2 className="text-2xl md:text-3xl font-semibold text-center md:text-left">This is Saidazizxon's Resume</h2>
          <p className="my-4 md:my-8 text-center md:text-left">
            I'm studying at Turin's Lyceum in the second course.My major is economics(math and english).I've learned proggraming(Frontend Development) in Coddy Camp IT Academy for about 1 year.
          </p>
          <p className="text-center md:text-left">
            Driven by a passion for coding and innovation, I am committed to honing my skills and becoming a highly skilled programmer who can create impactful solutions. My goal is to continually learn, grow, and contribute to meaningful projects that make a difference in the tech world.
          </p>
          <div className="mt-8 md:mt-10">
            <ul className="space-y-2">
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-semibold text-lg">Full Name:</h3>
                <h3 className="sm:ml-2">Saidazizxon Saydinabiyev</h3>
              </li>
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-semibold text-lg">Date of Birth:</h3>
                <h3 className="sm:ml-2">24 October 2007</h3>
              </li>
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-semibold text-lg">Website:</h3>
                <h3 className="sm:ml-2">company.co</h3>
              </li>
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-semibold text-lg">Email:</h3>
                <h3 className="sm:ml-2">saidazizsaidnabiev209@gmail.com</h3>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-full md:w-[40%] lg:w-[30%] h-auto mt-10 md:mt-0">
          <img
            className="rounded-xl w-full object-cover"
            src="https://burst.shopifycdn.com/photos/software-developer-on-php-code.jpg?width=1000&format=pjpg&exif=0&iptc=0"
            alt="Software Developer"
          />
        </div>
      </div>

      <div className='my-12'>
        <h1 className='text-4xl font-bold text-center text-gray-800 mb-8'>What I know?</h1>
        <div className='flex flex-col md:flex-row gap-10 items-center justify-center'>

          <div className='w-full md:w-1/3 p-4'>
            <h2 className='flex items-center mb-4 font-semibold text-xl'>
              <FaHtml5 className='text-3xl font-semibold text-orange-600 hover:scale-125' />
              <FaCss3Alt className='text-3xl font-semibold text-blue-600 hover:scale-125 ml-4' />
            </h2>
            <p className='leading-6 text-lg'>HTML is a markup language used to create static web pages and web applications. CSS is a style sheet language responsible for the presentation of documents written in a markup language. Consists of tags surrounding content.</p>
          </div>

          <div className='w-full md:w-1/3 p-4'>
            <h2 className='font-semibold mb-4 text-xl'>
              <FaJsSquare className='text-3xl font-semibold hover:scale-125 text-yellow-500' />
            </h2>
            <p className='leading-6 text-lg'>JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.</p>
          </div>

          <div className='w-full md:w-1/3 p-4'>
            <h2 className='font-semibold mb-4 text-xl'>
              <GrReactjs className='text-3xl font-semibold hover:scale-125 text-blue-500' />
            </h2>
            <p className='leading-6 text-lg'>React (also known as React.js or ReactJS) is a free and open-source front-end JavaScript library for building user interfaces based on components by Facebook Inc. It is maintained by Meta (formerly Facebook) and a community of individual developers and companies.</p>
          </div>
        </div>

        <div className='flex flex-col md:flex-row gap-10 items-center justify-center'>
          <div className="w-full md:w-1/3 p-4">
            <h2 className="font-semibold mb-4 text-xl">
              <FaFigma className='text-3xl font-semibold hover:scale-125 text-red-800'/>
            </h2>
            <p className="leading-6 text-lg">
              Figma is a web-based interface design tool that allows for real-time collaboration. It is perfect for creating UI/UX designs, wireframes, and prototypes efficiently.
            </p>
          </div>

          <div className="w-full md:w-1/3 p-4">
            <h2 className="font-semibold mb-4 text-xl">
              <FaGitAlt className='text-3xl font-semibold hover:scale-125 text-[#E84D31]'/>
            </h2>
            <p className="leading-6 text-lg">
              Git is a distributed version control system that tracks changes in source code. It allows multiple developers to collaborate and maintain the integrity of the project.
            </p>
          </div>

          <div className="w-full md:w-1/3 p-4">
            <h2 className="font-semibold mb-4 text-xl">
              <FaGithub className='text-3xl font-semibold hover:scale-125'/>
            </h2>
            <p className="leading-6 text-lg">
              GitHub is a platform for hosting and collaborating on Git repositories. It offers tools for version control, issue tracking, and continuous integration to streamline development workflows.
            </p>
          </div>
        </div>
      </div>


      <section className="py-12 bg-gray-100" id="projects">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Projects</h2>
          <p className="text-center text-lg text-gray-600 mb-12">
            Here are some of the projects I’ve worked on recently.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-all hover:scale-105">
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 my-2">{project.description}</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-500 hover:text-indigo-700 font-medium"
                  >
                    View Project
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="my-12" id="blog">
        <h2 className="text-3xl font-semibold text-center mb-8">
          <span className="text-gray-800">Latest</span> <span className="text-pink-500">News</span>
        </h2>
        <div className="flex justify-center flex-wrap gap-6">
          {blogPosts.map((post, index) => (
            <div key={index} className="flex shadow-md p-6 rounded-lg w-full max-w-4xl">
              <img src={post.image} alt={post.title} className="w-1/3 rounded-lg object-cover mr-6" />
              <div className="flex flex-col justify-between w-2/3">
                <div>
                  <h3 className="text-2xl font-semibold mb-2">{post.title}</h3>
                  <p className="text-gray-500 mb-4">
                    By: {post.author} <FaHeart className="inline ml-4 text-red-500" /> {post.likes} <FaComment className="inline ml-4 text-gray-400" /> {post.comments}
                  </p>
                  <p className="text-gray-700 mb-4">{post.description}</p>
                  <p className="text-gray-700 font-semibold mb-4">{post.fullDescription}</p>
                  <p className="text-gray-700 mb-4">{post.additionalText}</p>
                </div>
                <a href="#" className="text-pink-500 font-semibold hover:underline">Read more &raquo;</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col md:flex-row justify-center items-center my-10 px-4 md:px-10" id="contact">
        <div className="w-full max-w-md mx-auto mb-8 md:mb-0 md:mr-8">
          <form ref={form} onSubmit={sendEmail} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Full Name"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your Email"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Message"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-500 text-white font-bold py-2 rounded-md hover:bg-yellow-600 transition-all"
            >
              Send
            </button>
          </form>
        </div>

        <div className="text-center md:text-left w-full max-w-xs mx-auto">
          <h2 className="text-3xl md:text-[38px] my-6 font-semibold text-gray-800">Say Hello</h2>
          <p className="text-gray-600 text-lg md:text-[18px] mb-1">010-020-0340</p>
          <p className="text-black mb-4 hover:underline cursor-pointer">
            <a className="text-lg md:text-[18px]" href="mailto:hello@domain.com">hello@domain.com</a>
          </p>
          <div className="flex justify-center md:justify-start gap-4 my-8">
            <a href="#" className="text-gray-600 hover:text-gray-800">
              <FaFacebook className="text-xl md:text-[20px]" />
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              <FaTwitter className="text-xl md:text-[20px]" />
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              <FaInstagram className="text-xl md:text-[20px]" />
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              <FaLinkedinIn className="text-xl md:text-[20px]" />
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              <FaYoutube className="text-xl md:text-[20px]" />
            </a>
          </div>
          <p className="text-gray-500 text-base mt-12 mb-4 pt-4">
            Copyright © 2024 Saidazizxon Resume Page
          </p>
          <p className="text-gray-500 text-base">
            Design: <a href="#" className="hover:underline">Tooplate</a>
          </p>
        </div>
      </section>
    </>
  )
}

export default Home