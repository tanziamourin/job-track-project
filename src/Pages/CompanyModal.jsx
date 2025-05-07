import React, { useEffect } from "react";

const CompanyModal = ({ company, onClose }) => {
  useEffect(() => {
    document.title = "Company Details | JobTrack";
  }, []);
  return (
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-start overflow-y-auto py-10 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded-lg w-full max-w-2xl mx-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
          aria-label="Close modal"
        >
          &times;
        </button>

        {/* Company Header */}
        <div className="flex items-start mb-6 border-b pb-4">
          {company.logo && (
            <img
              src={company.logo}
              alt={`${company.name} logo`}
              className="h-16 w-16 object-contain mr-4"
            />
          )}
          <div>
            <h2 className="text-2xl font-bold">{company.name}</h2>
            <p className="text-gray-600">{company.industry}</p>
            <p className="text-sm mt-2">
              <span className="font-medium">Location:</span> {company.location}
            </p>
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              Visit Company Website
            </a>
          </div>
        </div>

        {/* Jobs List */}
        <h3 className="text-xl font-semibold mb-4">Current Job Openings</h3>
        {company.jobs && company.jobs.length > 0 ? (
          <div className="space-y-4">
            {company.jobs.map((job) => (
              <div
                key={job.id}
                className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg">{job.title}</h4>
                    <div className="flex flex-wrap gap-2 mt-1 mb-2">
                      <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {job.jobType}
                      </span>
                      <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
                        {job.location}
                      </span>
                      <span className="text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded">
                        {job.salary}
                      </span>
                    </div>
                  </div>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors whitespace-nowrap"
                  >
                    Apply Now
                  </a>
                </div>

                <p className="text-gray-700 my-3">{job.description}</p>

                {job.requirements && job.requirements.length > 0 && (
                  <div className="mt-3">
                    <h5 className="font-medium text-gray-900">Requirements:</h5>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="text-sm text-gray-700">
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">
            No current job openings at this company.
          </p>
        )}
      </div>
    </div>
  );
};

export default CompanyModal;
