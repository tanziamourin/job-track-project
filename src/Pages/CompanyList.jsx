import React, { useState, useEffect } from 'react';
import CompanyModal from './CompanyModal';
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

const CompanyList = () => {
  const [companyData, setCompanyData] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/JobData.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        return response.json();
      })
      .then((data) => {
        setCompanyData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const handleCloseModal = () => {
    setSelectedCompany(null);
  };

  if (loading) {
    return <div className="text-center py-10">Loading companies...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Helmet>
        <title>Companies | JobTrack</title>
      </Helmet>

      {/* Animated heading */}
      <motion.h1
        className="text-3xl md:text-4xl font-semibold text-center text-gray-800 mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Explore Top Companies
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companyData.map((company, index) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-10 mt-10 text-center rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow flex flex-col"
          >
            <div className="flex justify-center items-center mb-4">
              {company.logo && (
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="h-12 w-12 rounded-3xl object-contain mr-3"
                />
              )}
              <h2 className="text-xl font-bold">{company.name}</h2>
            </div>
            <p className="text-gray-600 mb-2">{company.industry}</p>
            <p className="text-sm text-gray-500 mb-4">
              <span className="font-medium">Location:</span> {company.location}
            </p>
            <button
              onClick={() => setSelectedCompany(company)}
              className="mt-auto px-4 py-2 hover:bg-[#003366] text-white rounded bg-[#66B3FF] transition-colors"
            >
              View Jobs
            </button>
          </motion.div>
        ))}
      </div>

      {selectedCompany && (
        <CompanyModal company={selectedCompany} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default CompanyList;
