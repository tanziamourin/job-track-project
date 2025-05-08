import React, { useEffect } from "react";

import { Link } from "react-router";

const AppliedJobs = () => {
  useEffect(() => {
    document.title = "Applied Jobs | JobTrack";
  }, []);

  return (
    <div className="p-4 lg:p-8 text-center text-primary mt-16">
      <h2 className="text-2xl font-semibold mb-6 text-primary">Applied Jobs</h2>

      <div className="">
        <p>You haven’t applied to any jobs yet.</p>
        <Link to="/" className="px-6 py-3 my-10 border border-[#003366] btn text-accent rounded-md hover:bg-[#003366]   transition  ">
          Go to Home Page
        </Link>
      </div>
    </div>
  );
};

export default AppliedJobs;
