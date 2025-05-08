// src/components/Statistics.jsx
import React from "react";
import CountUp from "react-countup";

const stats = [
  {
    icon: "💼",
    value: 1200,
    label: "Jobs Listed",
  },
  {
    icon: "🏢",
    value: 300,
    label: "Companies",
  },
  {
    icon: "👩‍💻",
    value: 4500,
    label: "Active Job Seekers",
  },
  {
    icon: "✅",
    value: 980,
    label: "Successful Hires",
  },
];

const Statistics = () => {
  return (
    <section className="my-16    py-16">
      <div className="text-center mb-12 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-10">
          Empowering Careers With Real Results
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
          Empowering job seekers and employers with verified listings, fast
          applications, and real success.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow text-center hover:scale-105 transition-transform duration-300"
          >
            <div className="text-4xl mb-4 text-primary">{stat.icon}</div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              <CountUp end={stat.value} duration={3} />+
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;
