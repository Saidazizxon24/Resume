import { useState } from 'react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/portfolio.zip'; // Replace with your actual ZIP file path in the public folder
    link.download = 'ReactJS_Portfolio.zip'; // Name of the downloaded file
    link.click();
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-800 shadow-md z-50">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl text-white font-bold tracking-wide transform transition duration-500 hover:scale-105">
            My Portfolio
          </h1>
        </div>

        <nav className="hidden md:flex justify-center flex-grow">
          <ul className="flex gap-8 text-lg list-none text-gray-300">
            <li className="hover:text-white transition duration-300 ease-in-out cursor-pointer transform hover:scale-110">
              <a href="#about">About me</a>
            </li>
            <li className="hover:text-white transition duration-300 ease-in-out cursor-pointer transform hover:scale-110">
              <a href="#projects">Projects</a>
            </li>
            <li className="hover:text-white transition duration-300 ease-in-out cursor-pointer transform hover:scale-110">
              <a href="#blog">Blog</a>
            </li>
            <li className="hover:text-white transition duration-300 ease-in-out cursor-pointer transform hover:scale-110">
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>

        <div className="hidden md:block">
          <button
            onClick={handleDownload}
            className="px-4 py-2 text-white font-semibold rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 hover:from-pink-500 hover:to-orange-500 transform transition duration-500 ease-in-out hover:scale-105"
          >
            Download Portfolio
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={toggleMobileMenu} className="text-white text-2xl">
            {isMobileMenuOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="absolute top-16 left-0 w-full text-white shadow-lg md:hidden z-50 min-h-28 overflow-y-auto bg-black/60"
        >
          <ul className="flex flex-col items-center gap-6 py-6 text-lg">
            <li className="hover:text-teal-400 transition duration-300 ease-in-out cursor-pointer">
              <a href="#about">About me</a>
            </li>
            <li className="hover:text-teal-400 transition duration-300 ease-in-out cursor-pointer">
              <a href="#projects">Projects</a>
            </li>
            <li className="hover:text-teal-400 transition duration-300 ease-in-out cursor-pointer">
              <a href="#blog">Blog</a>
            </li>
            <li className="hover:text-teal-400 transition duration-300 ease-in-out cursor-pointer">
              <a href="#contact">Contact</a>
            </li>
            <li>
              <button
                onClick={handleDownload}
                className="px-4 py-2 text-white font-semibold rounded-lg bg-gradient-to-r from-teal-400 to-blue-500 hover:from-pink-500 hover:to-orange-500 transform transition duration-500 ease-in-out hover:scale-105"
              >
                Download Portfolio
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
