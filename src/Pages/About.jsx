import React, { useEffect } from "react";

const About = () => {
  useEffect(() => {
    document.title = "About | JobTrack ";
  }, []);

  return (
    <section className="py-16 px-6 md:px-16 lg:px-32">
      <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            About <span className="text-[#003366]"> JobTrack</span>
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            JobTrack is your trusted companion in the job-seeking journey.
            Whether you're a recent graduate or a seasoned professional,
            JobTrack helps you explore verified job listings, connect with top
            companies, and apply with ease. Our platform streamlines the entire
            hiring process, making job hunting smarter, faster, and more
            effective.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Browse jobs from top companies in real-time</li>
            <li>Track your applications and save your favorites</li>
            <li>Instant apply with optimized profile matching</li>
            <li>Stay informed with helpful career insights and updates</li>
          </ul>
        </div>

        {/* Image */}
        <div className="lg:w-1/2">
          <img
            src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260"
            alt="About JobTrack"
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
