import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { motion } from "framer-motion";
import CompanyModal from "./CompanyModal"; 

const CompanyDetails = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null); 

  useEffect(() => {
    fetch("/JobData.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => String(item.id) === id);
        setCompany(found);
      })
      .catch((error) => console.error("Error loading company data:", error));
  }, [id]);

  if (!company) return <p className="text-center py-10">Loading company details...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-bold text-center mb-2">{company.name}</h1>
        <p className="text-center text-gray-600">{company.industry}</p>
        <p className="text-center text-sm text-gray-500">{company.location}</p>
      </motion.div>

      <h2 className="text-2xl font-semibold mb-10">Available Jobs</h2>
      <div className="space-y-5">
        {company.jobs && company.jobs.length > 0 ? (
          company.jobs.map((job, idx) => (
            <motion.div
              key={idx}
              className=" rounded-2xl p-5 shadow-xl shadow-blue-950 "
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="text-xl font-bold mb-2">{job.title}</h3>
              <p><strong>Type:</strong> {job.jobType}</p>
              <p><strong>Salary:</strong> {job.salary}</p>
              <button
                className="px-6 my-10 py-3 border border-[#003366] btn text-accent rounded-md hover:bg-[#003366] transition"
                onClick={() => {
                  setSelectedJob(job);
                  setShowCompanyModal(true); 
                }}
              >
                View Details
              </button>
            </motion.div>
          ))
        ) : (
          <p>No jobs available for this company.</p>
        )}
      </div>

      {showCompanyModal && selectedJob && (
        <CompanyModal
          company={company}
          selectedJob={selectedJob}
          onClose={() => {
            setShowCompanyModal(false);
            setSelectedJob(null);
          }}
        />
      )}
    </div>
  );
};

export default CompanyDetails;
