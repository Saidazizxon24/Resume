/* eslint-disable react/no-unescaped-entities */
import myphoto from './assets/myphoto.jpg'
import Certificate from './assets/Certificate.png'
import hospital from './assets/hospital.png'
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJsSquare } from "react-icons/fa";
import { GrReactjs } from "react-icons/gr";
import { FaHeart, FaComment } from "react-icons/fa";
// import { FaFacebook } from "react-icons/fa";
// import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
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

      <div className="flex flex-col md:flex-row justify-center items-center gap-12 px-6 py-12" id="about">
        <div className="w-full md:w-3/5 lg:w-1/2">
          <h2 className="text-3xl font-bold text-center md:text-left text-gray-800">
            This is Saidazizxon's Resume
          </h2>
          <p className="my-6 text-gray-600 text-center md:text-left leading-relaxed">
            I'm studying at Turin's Lyceum in the second course. My major is economics (math and English).
            I've learned programming (Frontend Development) at Coddy Camp IT Academy for about 1 year.
          </p>
          <p className="text-gray-600 text-center md:text-left leading-relaxed">
            Driven by a passion for coding and innovation, I am committed to honing my skills and becoming
            a highly skilled programmer who can create impactful solutions. My goal is to continually learn,
            grow, and contribute to meaningful projects that make a difference in the tech world.
          </p>
          <div className="mt-8">
            <ul className="space-y-4">
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-medium text-gray-800">Full Name:</h3>
                <h3 className="sm:ml-2 text-gray-600">Saidazizxon Saydinabiyev</h3>
              </li>
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-medium text-gray-800">Date of Birth:</h3>
                <h3 className="sm:ml-2 text-gray-600">24 October 2007</h3>
              </li>
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-medium text-gray-800">Website:</h3>
                <h3 className="sm:ml-2 text-blue-500 hover:underline cursor-pointer">
                  company.co
                </h3>
              </li>
              <li className="flex flex-col sm:flex-row">
                <h3 className="font-medium text-gray-800">Email:</h3>
                <h3 className="sm:ml-2 text-gray-600">saidazizsaidnabiev209@gmail.com</h3>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-full md:w-2/5 lg:w-1/3">
          <img
            className="rounded-lg shadow-lg w-full object-cover"
            src="https://burst.shopifycdn.com/photos/software-developer-on-php-code.jpg?width=1000&format=pjpg&exif=0&iptc=0"
            alt="Software Developer"
          />
        </div>
      </div>


      <div className="my-16">
        <h1 className="text-5xl font-extrabold text-center text-gray-900 mb-12 bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 text-transparent bg-clip-text">
          What I Know
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          <div className="bg-white shadow-lg rounded-lg p-6 transform transition-transform hover:scale-105">
            <h2 className="flex items-center justify-center mb-4 text-2xl font-semibold text-gray-800">
              <FaHtml5 className="text-4xl text-orange-600 mr-3 hover:text-orange-500 transition-transform duration-300 transform hover:scale-125" />
              <FaCss3Alt className="text-4xl text-blue-600 hover:text-blue-500 transition-transform duration-300 transform hover:scale-125" />
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              HTML structures web content, while CSS styles and enhances the presentation of documents, allowing for visually appealing and functional designs.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-6 transform transition-transform hover:scale-105">
            <h2 className="flex items-center justify-center mb-4 text-2xl font-semibold text-gray-800">
              <FaJsSquare className="text-4xl text-yellow-500 hover:text-yellow-400 transition-transform duration-300 transform hover:scale-125" />
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              JavaScript powers dynamic and interactive content on websites, from multimedia control to animations and advanced web functionalities.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-6 transform transition-transform hover:scale-105">
            <h2 className="flex items-center justify-center mb-4 text-2xl font-semibold text-gray-800">
              <GrReactjs className="text-4xl text-blue-500 hover:text-blue-400 transition-transform duration-300 transform hover:scale-125" />
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              React is a powerful JavaScript library for building component-based user interfaces, enabling fast and efficient development of scalable apps.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-6 transform transition-transform hover:scale-105">
            <h2 className="flex items-center justify-center mb-4 text-2xl font-semibold text-gray-800">
              <FaFigma className="text-4xl text-red-600 hover:text-red-500 transition-transform duration-300 transform hover:scale-125" />
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              Figma facilitates collaborative UI/UX design with tools for wireframes, prototypes, and real-time feedback, streamlining the design process.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-6 transform transition-transform hover:scale-105">
            <h2 className="flex items-center justify-center mb-4 text-2xl font-semibold text-gray-800">
              <FaGitAlt className="text-4xl text-[#E84D31] hover:text-red-400 transition-transform duration-300 transform hover:scale-125" />
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              Git manages and tracks changes in code projects, fostering collaboration and ensuring the integrity of development workflows.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-6 transform transition-transform hover:scale-105">
            <h2 className="flex items-center justify-center mb-4 text-2xl font-semibold text-gray-800">
              <FaGithub className="text-4xl text-gray-800 hover:text-gray-600 transition-transform duration-300 transform hover:scale-125" />
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              GitHub enhances version control and collaboration by hosting repositories and offering tools for seamless software development.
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

        <div className="text-center md:text-left w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-3xl md:text-4xl my-6 font-bold text-gray-800">Say Hello</h2>
          <p className="text-gray-600 text-lg md:text-xl mb-2">
            <span className="font-semibold">Phone:</span> +998 99 323-83-22
          </p>
          <p className="text-black mb-6 cursor-pointer">
            <a className="text-lg md:text-xl font-semibold underline hover:text-blue-600 transition duration-300" href="mailto:saidazizsaidnabiev209@gmail.com">
              saidazizsaidnabiev209@gmail.com
            </a>
          </p>

          <div className="flex justify-center md:justify-start gap-6 my-8">
            <a
              href="https://instagram.com/saidazizxon_24"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-pink-500 text-2xl transform hover:scale-110 transition duration-300"
            >
              <FaInstagram className="text-3xl md:text-4xl" />
            </a>
            <a
              href="https://t.me/saidazizxon_24"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-500 text-2xl transform hover:scale-110 transition duration-300"
            >
              <FaTelegram className="text-3xl md:text-4xl" />
            </a>
            <a
              href="https://youtube.com/@saidazizsaidnabiev?si=Gp1_6PLv5ywMtiof"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-red-500 text-2xl transform hover:scale-110 transition duration-300"
            >
              <FaYoutube className="text-3xl md:text-4xl" />
            </a>
          </div>

          <p className="text-gray-500 text-base mt-12 mb-4 pt-4 border-t border-gray-200">
            &copy; 2024 Saidazizxon Resume Page
          </p>

          <p className="text-gray-600 text-lg md:text-xl font-medium mb-4">
            Scan the QR code below to view my graduation certificate:
          </p>

          <div className="flex justify-center">
            <img
              src={Certificate}
              alt="QR Code for Graduation Certificate"
              className="w-64 h-64 md:w-80 md:h-80 object-contain shadow-lg rounded-lg"
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default Home