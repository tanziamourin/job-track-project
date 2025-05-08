import React from "react";
import { Briefcase, Search, CheckCircle } from "lucide-react";
import { Link } from "react-router"; 
import { motion } from "framer-motion";
import heroImage from "../assets/ant-rozetsky-HXOllTSwrpM-unsplash.jpg"; 

const Hero = () => {
  return (
    <>
      {/* Hero Banner */}
      <section className="flex flex-col-reverse lg:flex-row items-center justify-between px-6 md:px-16 lg:px-32 py-12  my-16">
        {/* Text Content */}
        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Empower Your Career with <br />
            <span className="text-primary">Smart Job Solutions</span>
          </h1>
          <p className="text-gray-600 text-base md:text-lg mb-8">
            Discover top job opportunities, apply instantly, and grow your
            career with confidence. Let’s get started on your journey today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link to="/about">
              <button className="px-6 py-3 border border-[#003366] btn text-accent rounded-md hover:bg-[#003366] transition">
                Learn More
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="w-full lg:w-1/2 mb-10 lg:mb-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src={heroImage} 
            alt="Hero"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="my-16">
        <motion.section
          className="py-12 px-6 md:px-16 lg:px-32 my-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-center text-gray-800 mb-10">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 m-10 text-center">
            {/* Step 1 */}
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Search className="mx-auto text-[#003366] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Explore Jobs</h3>
              <p className="text-gray-600">
                Browse hundreds of job listings across various industries, all
                tailored to your skills and interests.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <Briefcase className="mx-auto text-[#003366] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Apply with Ease</h3>
              <p className="text-gray-600">
                Apply instantly with one click. Customize your application with
                your resume and profile.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <CheckCircle className="mx-auto text-[#003366] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Get Hired</h3>
              <p className="text-gray-600">
                Get noticed by top companies and receive offers directly in your
                inbox.
              </p>
            </motion.div>
          </div>
        </motion.section>
      </section>
    </>
  );
};

export default Hero;
