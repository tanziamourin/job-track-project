import React from "react";
import { Link } from "react-router";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="px-4 py-8 dark:bg-gray-100 dark:text-gray-600">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between space-y-6 sm:space-y-0">
        {/* Left links */}
        <ul className="flex flex-wrap items-center space-x-4 sm:space-x-8 text-sm">
          <li>
            <a
              rel="noopener noreferrer"
              href="#"
              className="hover:text-primary"
            >
              Terms of Use
            </a>
          </li>
          <li>
            <a
              rel="noopener noreferrer"
              href="#"
              className="hover:text-primary"
            >
              Privacy
            </a>
          </li>
        </ul>

        {/* Center logo */}
        <Link
          to="/"
          onClick={scrollToTop}
          className="text-xl font-bold text-primary"
        >
          JobTrack
        </Link>

        {/* Social media icons */}
        <ul className="flex space-x-4 text-xl text-gray-600 dark:text-gray-800">
          <li>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              <FaInstagram />
            </a>
          </li>
          <li>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              <FaFacebookF />
            </a>
          </li>
          <li>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              <FaTwitter />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
