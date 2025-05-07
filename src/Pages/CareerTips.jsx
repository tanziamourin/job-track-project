import React, { useEffect } from "react";

const tips = [
  {
    title: "📄 Tailor Your Resume",
    content:
      "Customize your resume for each job. Highlight skills and experiences that align with the job description.",
  },
  {
    title: "🎯 Set Clear Goals",
    content:
      "Know what role or industry you want. Clear goals help you target the right jobs and stand out to employers.",
  },
  {
    title: "🧠 Practice Common Interview Questions",
    content:
      "Rehearse common and behavioral questions. Use the STAR method to structure your answers.",
  },
  {
    title: "🌐 Build Your Online Presence",
    content:
      "Update your LinkedIn profile and contribute to relevant platforms to grow your personal brand.",
  },
  {
    title: "📚 Keep Learning",
    content:
      "Stay up-to-date by taking courses and attending webinars to strengthen your skills and adaptability.",
  },
];

const CareerTips = () => {
  useEffect(() => {
    document.title = "Career Tips | JobTrack";
  }, []);
  return (
    <div>
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center text-[#003366] mb-6">
          🚀 Career Tips for Job Seekers
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Enhance your job search strategy and professional growth with these
          essential tips.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="bg-white shadow-lg border-l-4 border-[#003366] p-5 rounded-xl transition-transform hover:scale-105 hover:shadow-xl"
            >
              <h2 className="text-xl font-semibold text-[#003366] mb-2">
                {tip.title}
              </h2>
              <p className="text-gray-700">{tip.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareerTips;
